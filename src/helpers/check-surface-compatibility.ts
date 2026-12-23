import { nestedBlocks } from "./check-layout-rules.js";

/**
 * Surfaces where Block Kit payloads are rendered. Each has a different set of
 * blocks/elements it accepts.
 */
export type Surface = "message" | "modal" | "home";

// Source of truth: https://docs.slack.dev/blocks.json — the canonical JSON
// that powers the "Surfaces" column on each block's reference page. Every
// block entry there has an `available-in-surfaces` array valued with some
// subset of ["Modals", "Messages", "Home tabs"]. Whatever's missing from
// that array is what we forbid here.
//
// Three entries below intentionally deviate from blocks.json — Slack's canonical
// data lists a surface where the block doesn't actually render. Each is
// empirically grounded:
//   • card / modals   — blocks.json lists Modals; fails to render there.
//   • file / messages — inbound-only; apps can't send it outbound at all
//     (https://docs.slack.dev/reference/block-kit/blocks/file-block:
//     "You can't add this block to app surfaces directly...").
//   • table / home tabs — blocks.json lists Home tabs; Tightknit testing shows
//     the table block renders on messages only (modals and home drop it).
//
// data_table does NOT inherit table's home-tab deviation: blocks.json and its
// reference page (https://docs.slack.dev/reference/block-kit/blocks/data-table-block)
// both list Messages and Home tabs, so it follows the canonical data.
const BLOCKS_NOT_ALLOWED_IN_MESSAGE = new Set(["alert", "file"]);

const BLOCKS_NOT_ALLOWED_IN_MODAL = new Set([
  "card",
  "carousel",
  "container",
  "context_actions",
  "data_table",
  "data_visualization",
  "file",
  "markdown",
  "plan",
  "question",
  "table",
  "task_card",
]);

const BLOCKS_NOT_ALLOWED_IN_HOME = new Set([
  "alert",
  "context_actions",
  "file",
  "markdown",
  "plan",
  "question",
  "table",
  "task_card",
]);

const FORBIDDEN_BY_SURFACE: Record<Surface, Set<string>> = {
  message: BLOCKS_NOT_ALLOWED_IN_MESSAGE,
  modal: BLOCKS_NOT_ALLOWED_IN_MODAL,
  home: BLOCKS_NOT_ALLOWED_IN_HOME,
};

/**
 * Per-surface block-count caps. Per
 * https://docs.slack.dev/reference/block-kit/blocks:
 * "You can include up to 50 blocks in each message, and 100 blocks in modals
 * or Home tabs." The top-level schema enforces the looser 100 cap
 * unconditionally so that modal/home payloads validate; the stricter message
 * cap is applied here once the surface is known.
 */
/** Guards against adversarial payloads; layout nesting stops at two levels. */
const MAX_WALK_DEPTH = 50;

const MAX_BLOCKS_BY_SURFACE: Record<Surface, number> = {
  message: 50,
  modal: 100,
  home: 100,
};

/**
 * Reports any blocks whose type is not allowed on the given surface. Slack's
 * surface compatibility matrix is documented at
 * https://docs.slack.dev/surfaces/. Element-level restrictions (e.g. `file_input`
 * only valid in modals) are checked here by looking at each input block's inner
 * `element.type`.
 * @param blocks - array of Block Kit blocks
 * @param surface - target surface
 * @returns array of error messages (empty when all blocks are surface-compatible)
 */
export function checkSurfaceCompatibility(blocks: readonly unknown[], surface: Surface): string[] {
  const forbidden = FORBIDDEN_BY_SURFACE[surface];
  const errors: string[] = [];

  const maxBlocks = MAX_BLOCKS_BY_SURFACE[surface];
  if (blocks.length > maxBlocks) {
    errors.push(`surface '${surface}' allows at most ${maxBlocks} blocks (got ${blocks.length})`);
  }

  // Layout children follow the host surface's block rules, so a type the
  // surface rejects is rejected inside a layout too, at any depth.
  const visit = (value: unknown, path: string, insideLayout: boolean, depth: number): void => {
    if (value === null || typeof value !== "object") {
      return;
    }
    const block = value as { type?: unknown; element?: { type?: unknown } };
    if (typeof block.type === "string" && forbidden.has(block.type)) {
      errors.push(`${path}.type '${block.type}' is not allowed on surface '${surface}'`);
      // Block itself is already rejected — element-level errors would be
      // redundant noise for the same misuse.
      return;
    }
    if (block.type === "input" && block.element?.type === "file_input" && surface !== "modal") {
      errors.push(`${path}.element.type 'file_input' is only allowed in modal surfaces (got '${surface}')`);
    }
    if (depth >= MAX_WALK_DEPTH) {
      return;
    }
    if (block.type === "layout" || insideLayout) {
      for (const [child, childPath] of nestedBlocks(block as Record<string, unknown>)) {
        visit(child, `${path}${childPath}`, true, depth + 1);
      }
    }
  };

  blocks.forEach((block, i) => {
    visit(block, `blocks[${i}]`, false, 0);
  });

  return errors;
}
