import { validateBlockKit } from "../src/validate-block-kit";

describe("validateBlockKit", () => {
  describe("target: blocks (default)", () => {
    it("accepts a valid blocks array", () => {
      const result = validateBlockKit([{ type: "section", text: { type: "mrkdwn", text: "hi" } }]);
      expect(result.valid).toBe(true);
      expect(result.errors).toEqual([]);
    });

    it("returns structural errors from the schema", () => {
      const result = validateBlockKit([{ type: "section" }]);
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    it("skips the caveat helpers once the schema has rejected the payload", () => {
      // The helpers cross-check fields that are already well-formed, so they
      // only run on a schema-valid payload. Skipping them also keeps a payload
      // that ignores the schema's size caps from reaching their per-element
      // loops — that is how an over-cap `axis_config.categories` turned into
      // CPU amplification.
      const result = validateBlockKit([
        { type: "divider", block_id: "dup" },
        { type: "section", block_id: "dup" }, // schema-invalid: no text/fields
      ]);
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
      expect(result.errors.some((e) => e.includes("block_id"))).toBe(false);
    });

    it("does not throw on an oversized chart, however many errors it implies", () => {
      // 25,000 categories × 6 series used to materialize ~150k messages and
      // blow V8's argument limit on `errors.push(...helper())`.
      const result = validateBlockKit([
        {
          type: "data_visualization",
          title: "Chart",
          chart: {
            type: "line",
            series: Array.from({ length: 6 }, (_, s) => ({
              name: `s${s}`,
              data: Array.from({ length: 20 }, (_, d) => ({ label: `c${d}`, value: 1 })),
            })),
            axis_config: { categories: Array.from({ length: 25_000 }, (_, i) => `c${i}`) },
          },
        },
      ]);
      expect(result.valid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
      expect(result.errors.length).toBeLessThan(100);
    });

    it("combines schema errors with caveat helpers", () => {
      const result = validateBlockKit([
        { type: "table", rows: [[{ type: "raw_text", text: "a" }]] },
        { type: "table", rows: [[{ type: "raw_text", text: "b" }]] },
      ]);
      expect(result.valid).toBe(false);
      expect(result.errors.some((e) => e.includes("only one 'table' block"))).toBe(true);
    });

    it("flags two elements in one block sharing an action_id", () => {
      const button = (text: string) => ({
        type: "button",
        text: { type: "plain_text", text, emoji: true },
        action_id: "123",
      });
      const result = validateBlockKit([{ type: "actions", elements: [button("A"), button("B")] }]);
      expect(result.valid).toBe(false);
      expect(result.errors).toEqual([
        "blocks[0].elements[1].action_id must be unique within the block — '123' appears at elements[0] and elements[1]",
      ]);
    });

    it("accepts the same action_id in two different blocks", () => {
      const actions = (block_id: string) => ({
        type: "actions",
        block_id,
        elements: [{ type: "button", text: { type: "plain_text", text: "Go", emoji: true }, action_id: "123" }],
      });
      const result = validateBlockKit([actions("one"), actions("two")], { surface: "message" });
      expect(result.valid).toBe(true);
      expect(result.errors).toEqual([]);
    });

    it("accepts a single plan block", () => {
      const result = validateBlockKit([{ type: "plan", title: "Sprint plan" }]);
      expect(result.valid).toBe(true);
      expect(result.errors).toEqual([]);
    });

    it("flags more than one plan block", () => {
      const result = validateBlockKit([
        { type: "plan", title: "Plan A" },
        { type: "plan", title: "Plan B" },
      ]);
      expect(result.valid).toBe(false);
      expect(result.errors.some((e) => e.includes("only one 'plan' block"))).toBe(true);
    });

    it("accepts up to two data_visualization blocks in a message", () => {
      const viz = (id: string) => ({
        type: "data_visualization",
        block_id: id,
        title: "Chart",
        chart: { type: "pie", segments: [{ label: "Free", value: 1 }] },
      });
      const result = validateBlockKit([viz("a"), viz("b")]);
      expect(result.valid).toBe(true);
      expect(result.errors).toEqual([]);
    });

    it("flags more than two data_visualization blocks", () => {
      const viz = (id: string) => ({
        type: "data_visualization",
        block_id: id,
        title: "Chart",
        chart: { type: "pie", segments: [{ label: "Free", value: 1 }] },
      });
      const result = validateBlockKit([viz("a"), viz("b"), viz("c")]);
      expect(result.valid).toBe(false);
      expect(result.errors.some((e) => e.includes("data_visualization"))).toBe(true);
    });

    it("flags a chart data point whose label is not a declared category", () => {
      const result = validateBlockKit([
        {
          type: "data_visualization",
          title: "Weekly active users",
          chart: {
            type: "line",
            series: [
              {
                name: "Desktop",
                data: [
                  { label: "Mon", value: 1 },
                  { label: "Xyz", value: 2 },
                ],
              },
            ],
            axis_config: { categories: ["Mon", "Tue"] },
          },
        },
      ]);
      expect(result.valid).toBe(false);
      expect(result.errors.some((e) => e.includes("'Xyz'"))).toBe(true);
    });

    describe("data_table action_cell", () => {
      const markDone = (value: string) => ({
        type: "button",
        text: { type: "plain_text", text: "Mark done" },
        action_id: "mark_done",
        value,
      });
      const table = (...actionCells: unknown[]) => ({
        type: "data_table",
        caption: "Tasks",
        rows: [
          [
            { type: "raw_text", text: "Task" },
            { type: "raw_text", text: "Action" },
          ],
          ...actionCells.map((cell, i) => [{ type: "raw_text", text: `Task ${i}` }, cell]),
        ],
      });

      it("accepts action cells on message and home surfaces", () => {
        const blocks = [
          table({ type: "action_cell", element: markDone("task_1"), fallback: { type: "raw_text", text: "Open" } }),
        ];
        expect(validateBlockKit(blocks, { surface: "message" })).toEqual({ valid: true, errors: [] });
        expect(validateBlockKit({ type: "home", blocks }, { target: "home" })).toEqual({ valid: true, errors: [] });
      });

      it("accepts rows sharing an action_id, since the button value identifies the row", () => {
        const result = validateBlockKit([
          table(
            { type: "action_cell", element: markDone("task_1") },
            { type: "action_cell", element: markDone("task_2") },
          ),
        ]);
        expect(result).toEqual({ valid: true, errors: [] });
      });

      it("rejects a non-button element", () => {
        const iconButton = { type: "icon_button", icon: "trash", text: { type: "plain_text", text: "Delete" } };
        const result = validateBlockKit([table({ type: "action_cell", element: iconButton })]);
        expect(result.valid).toBe(false);
        expect(result.errors).toContain('blocks[0].rows[1][1].element.type: expected "button"');
      });
    });

    it("flags duplicate block_ids", () => {
      const result = validateBlockKit([
        { type: "divider", block_id: "x" },
        { type: "divider", block_id: "x" },
      ]);
      expect(result.valid).toBe(false);
      expect(result.errors.some((e) => e.includes("must be unique"))).toBe(true);
    });

    it("flags cumulative markdown over 12k", () => {
      const result = validateBlockKit([
        { type: "markdown", text: "a".repeat(7000) },
        { type: "markdown", text: "b".repeat(6000) },
      ]);
      expect(result.valid).toBe(false);
      expect(result.errors.some((e) => e.includes("cumulative markdown"))).toBe(true);
    });

    it("flags multiple focus_on_load: true", () => {
      const result = validateBlockKit([
        {
          type: "input",
          label: { type: "plain_text", text: "a" },
          element: {
            type: "plain_text_input",
            action_id: "a",
            focus_on_load: true,
          },
        },
        {
          type: "input",
          label: { type: "plain_text", text: "b" },
          element: {
            type: "plain_text_input",
            action_id: "b",
            focus_on_load: true,
          },
        },
      ]);
      expect(result.valid).toBe(false);
      expect(result.errors.some((e) => e.includes("focus_on_load: true"))).toBe(true);
    });
  });

  describe("surface compatibility", () => {
    it("rejects alert block on message surface (alert is modal-only per docs)", () => {
      const result = validateBlockKit([{ type: "alert", text: { type: "mrkdwn", text: "hi" } }], {
        surface: "message",
      });
      expect(result.valid).toBe(false);
      expect(result.errors.some((e) => e.includes("'alert'"))).toBe(true);
    });

    it("rejects table block on modal surface via target=modal", () => {
      const result = validateBlockKit(
        {
          type: "modal",
          title: { type: "plain_text", text: "hi" },
          blocks: [{ type: "table", rows: [[{ type: "raw_text", text: "a" }]] }],
        },
        { target: "modal" },
      );
      expect(result.valid).toBe(false);
      expect(result.errors.some((e) => e.includes("'table'"))).toBe(true);
    });
  });

  describe("target: modal", () => {
    it("accepts a valid modal view", () => {
      const result = validateBlockKit(
        {
          type: "modal",
          title: { type: "plain_text", text: "Hi" },
          blocks: [{ type: "divider" }],
        },
        { target: "modal" },
      );
      expect(result.valid).toBe(true);
    });

    it("rejects modal title over 24 chars", () => {
      const result = validateBlockKit(
        {
          type: "modal",
          title: { type: "plain_text", text: "x".repeat(25) },
          blocks: [{ type: "divider" }],
        },
        { target: "modal" },
      );
      expect(result.valid).toBe(false);
    });
  });

  describe("undefined property normalization", () => {
    it("ignores properties explicitly set to undefined (mirrors JSON.stringify)", () => {
      // Builder patterns like `value: x ?? undefined` produce explicit-undefined
      // properties that `JSON.stringify` drops before Slack ever sees them.
      // The validator should do the same, so `additionalProperties: false` in
      // the schema does not fire on these no-op fields.
      const option = {
        text: { type: "plain_text", text: "Only option", emoji: true },
        value: "only",
        url: undefined,
      };

      const result = validateBlockKit(
        {
          type: "modal",
          title: { type: "plain_text", text: "Pick one" },
          submit: { type: "plain_text", text: "Save" },
          blocks: [
            {
              type: "input",
              label: { type: "plain_text", text: "Choice" },
              element: {
                type: "static_select",
                action_id: "choice",
                options: [option],
                initial_option: option,
              },
            },
          ],
        },
        { target: "modal" },
      );

      expect(result.errors).toEqual([]);
      expect(result.valid).toBe(true);
    });

    it("recurses through nested arrays and objects", () => {
      const result = validateBlockKit([
        {
          type: "section",
          text: { type: "mrkdwn", text: "hi", verbatim: undefined },
          block_id: undefined,
        },
      ]);
      expect(result.errors).toEqual([]);
      expect(result.valid).toBe(true);
    });

    it("preserves explicit null values (distinct from undefined)", () => {
      // `null` is a legal JSON value that `JSON.stringify` keeps, so the
      // validator must not strip it — the schema may accept or reject nulls
      // on its own terms.
      const result = validateBlockKit([
        {
          type: "section",
          text: { type: "mrkdwn", text: "hi" },
          block_id: null,
        },
      ]);
      expect(result.valid).toBe(false);
      expect(result.errors.some((e) => e.includes("block_id"))).toBe(true);
    });

    it("does not mutate the caller-provided input", () => {
      const option = {
        text: { type: "plain_text", text: "Only option", emoji: true },
        value: "only",
        url: undefined as string | undefined,
      };
      const originalKeys = Object.keys(option);

      validateBlockKit([
        {
          type: "actions",
          elements: [
            {
              type: "static_select",
              action_id: "a",
              options: [option],
            },
          ],
        },
      ]);

      expect(Object.keys(option)).toEqual(originalKeys);
      expect("url" in option).toBe(true);
    });

    it("converts sparse array holes to null (matching JSON.stringify)", () => {
      // `JSON.stringify([, 1])` → `'[null,1]'`. `Array.prototype.map` skips
      // holes entirely, which would leave the slot as `undefined` after a naive
      // traversal and confuse schemas that accept null placeholders.

      // biome-ignore lint/suspicious/noSparseArray: deliberately testing sparse array behavior
      const sparse = [, { align: "left" }];
      const payload = [
        {
          type: "table",
          rows: [[{ type: "raw_text", text: "a" }]],
          column_settings: sparse,
        },
      ];
      const result = validateBlockKit(payload);
      expect(result.errors.some((e) => e.includes("column_settings") || e.includes("undefined"))).toBe(false);
    });

    it("converts undefined array slots to null (matching JSON.stringify)", () => {
      // `JSON.stringify([undefined])` → `'[null]'`. Schemas that accept
      // explicit null placeholders (e.g. `table_block.column_settings`) should
      // still pass when the builder used `undefined` in array slots.
      const payload = [
        {
          type: "table",
          rows: [[{ type: "raw_text", text: "a" }]],
          column_settings: [undefined, { align: "left" }],
        },
      ];

      const result = validateBlockKit(payload);
      // column_settings nulls are valid per the schema; the only shape issue
      // would come from other unrelated rules — assert no error mentions
      // column_settings or array slot normalization.
      expect(result.errors.some((e) => e.includes("column_settings") || e.includes("undefined"))).toBe(false);
    });

    it.each(["__proto__", "constructor", "prototype"])("reports an unknown %s key instead of dropping it", (key) => {
      const block = JSON.parse(`{"type":"divider","${key}":{"a":1}}`);
      expect(validateBlockKit([block])).toEqual({
        valid: false,
        errors: [`blocks[0]: unknown property '${key}'`],
      });

      const text = JSON.parse(`{"type":"mrkdwn","text":"hi","${key}":{"a":1}}`);
      expect(validateBlockKit([{ type: "section", text }]).valid).toBe(false);
    });

    it("does not propagate prototype-pollution keys through normalization", () => {
      // A payload with `__proto__`, `constructor`, or `prototype` as an own
      // key must not mutate `Object.prototype` — the walker should define those
      // keys instead of assigning them via bracket notation.
      const pollutedOption = JSON.parse(
        '{"text":{"type":"plain_text","text":"hi"},"value":"v","__proto__":{"polluted":"yes"}}',
      );

      validateBlockKit([
        {
          type: "actions",
          elements: [
            {
              type: "static_select",
              action_id: "a",
              options: [pollutedOption],
            },
          ],
        },
      ]);

      // Confirm no pollution leaked through. Using `{} as { polluted?: unknown }`
      // avoids a dependency on how the test runner structures its globals.
      expect(({} as { polluted?: unknown }).polluted).toBeUndefined();
    });

    it("does not stack-overflow on deeply nested input (depth-limited walk)", () => {
      // Build a payload nested well past the internal depth cap to make sure
      // stripUndefined returns rather than recursing forever.
      let node: Record<string, unknown> = { leaf: "x" };
      for (let i = 0; i < 1000; i++) {
        node = { nested: node };
      }

      expect(() => validateBlockKit([node])).not.toThrow();
    });
  });

  describe("target: home", () => {
    it("accepts a valid home view", () => {
      const result = validateBlockKit(
        {
          type: "home",
          blocks: [{ type: "section", text: { type: "mrkdwn", text: "hi" } }],
        },
        { target: "home" },
      );
      expect(result.valid).toBe(true);
    });

    // Slack lists all three as "Messages, Home tabs" (blocks.json and each
    // block's reference page), and none of them on modals.
    const messageAndHomeBlocks = [
      {
        type: "container",
        rich_text_title: {
          type: "rich_text",
          elements: [{ type: "rich_text_section", elements: [{ type: "text", text: "Weekly summary" }] }],
        },
        subtitle: { type: "mrkdwn", text: "*3* updates" },
        has_header_divider: true,
        child_blocks: [{ type: "section", text: { type: "mrkdwn", text: "All caught up" } }],
      },
      {
        type: "data_table",
        caption: "Stats",
        rows: [
          [
            { type: "raw_text", text: "Name" },
            { type: "raw_text", text: "Count" },
          ],
          [
            { type: "raw_text", text: "ana" },
            { type: "raw_number", value: 7, text: "7" },
          ],
        ],
      },
      {
        type: "data_visualization",
        title: "Signups",
        chart: {
          type: "pie",
          segments: [
            { label: "Web", value: 10 },
            { label: "Mobile", value: 5 },
          ],
        },
      },
    ];

    it("accepts a home view containing container, data_table, and data_visualization blocks", () => {
      const result = validateBlockKit({ type: "home", blocks: messageAndHomeBlocks }, { target: "home" });
      expect(result.errors).toEqual([]);
      expect(result.valid).toBe(true);
    });

    it.each(messageAndHomeBlocks.map((block) => [block.type, block] as const))(
      "accepts a home view containing only a %s block",
      (_type, block) => {
        const result = validateBlockKit({ type: "home", blocks: [block] }, { target: "home" });
        expect(result.errors).toEqual([]);
        expect(result.valid).toBe(true);
      },
    );

    it.each(messageAndHomeBlocks.map((block) => [block.type, block] as const))(
      "still rejects a %s block in a modal view",
      (type, block) => {
        const result = validateBlockKit(
          { type: "modal", title: { type: "plain_text", text: "M" }, blocks: [block] },
          { target: "modal" },
        );
        expect(result.valid).toBe(false);
        expect(result.errors).toContain(`blocks[0].type '${type}' is not allowed on surface 'modal'`);
      },
    );

    it("accepts home view with input block (home tabs support input)", () => {
      const result = validateBlockKit(
        {
          type: "home",
          blocks: [
            {
              type: "input",
              label: { type: "plain_text", text: "a" },
              element: { type: "plain_text_input", action_id: "a" },
            },
          ],
        },
        { target: "home" },
      );
      expect(result.valid).toBe(true);
    });
  });
});

describe("validateBlockKit — layout", () => {
  const section = { type: "section", text: { type: "mrkdwn", text: "x" } };
  const layout = (block: unknown) => ({ type: "layout", label: "L", rows: [{ items: [{ block }] }] });

  it("accepts a layout of sections on a message", () => {
    expect(validateBlockKit([layout(section)], { surface: "message" })).toEqual({ valid: true, errors: [] });
  });

  it("rejects a layout child the surface doesn't allow", () => {
    const result = validateBlockKit([layout({ type: "alert", text: { type: "plain_text", text: "a" } })], {
      surface: "message",
    });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain(
      "blocks[0].rows[0].items[0].block.type 'alert' is not allowed on surface 'message'",
    );
  });

  it("rejects layout nested three levels deep", () => {
    const container = (child: unknown) => ({
      type: "container",
      title: { type: "plain_text", text: "C" },
      child_blocks: [child],
    });
    const result = validateBlockKit([layout(container(layout(section)))]);
    expect(result.valid).toBe(false);
    expect(result.errors[0]).toContain("can nest at most 2 levels deep");
  });
});
