import { validateBlockKit } from "../src/validate-block-kit";
import { compileDef } from "./helpers/compile-def";

const button = {
  type: "button",
  text: { type: "plain_text", text: "Go" },
  action_id: "btn_a",
};

describe("blocks", () => {
  describe("actions_block", () => {
    const validate = compileDef("actions_block");

    it("accepts minimal valid", () => {
      expect(validate({ type: "actions", elements: [button] })).toBe(true);
    });

    it("rejects empty elements", () => {
      expect(validate({ type: "actions", elements: [] })).toBe(false);
    });

    it("rejects 26 elements (max 25)", () => {
      const elements = Array.from({ length: 26 }, (_, i) => ({
        ...button,
        action_id: `b${i}`,
      }));
      expect(validate({ type: "actions", elements })).toBe(false);
    });

    it("rejects wrong type discriminator", () => {
      expect(validate({ type: "section", elements: [button] })).toBe(false);
    });

    it("rejects a non-interactive element (divider)", () => {
      expect(validate({ type: "actions", elements: [{ type: "divider" }] })).toBe(false);
    });

    it("rejects additionalProperties", () => {
      expect(validate({ type: "actions", elements: [button], extra: 1 })).toBe(false);
    });
  });

  describe("alert_block", () => {
    const validate = compileDef("alert_block");

    it("accepts minimal valid with plain_text", () => {
      expect(validate({ type: "alert", text: { type: "plain_text", text: "hi" } })).toBe(true);
    });

    it("accepts mrkdwn text + all level values", () => {
      for (const level of ["default", "info", "warning", "error", "success"]) {
        expect(
          validate({
            type: "alert",
            text: { type: "mrkdwn", text: "x" },
            level,
          }),
        ).toBe(true);
      }
    });

    it("rejects unknown level", () => {
      expect(
        validate({
          type: "alert",
          text: { type: "plain_text", text: "x" },
          level: "panic",
        }),
      ).toBe(false);
    });

    it("rejects missing text", () => {
      expect(validate({ type: "alert" })).toBe(false);
    });
  });

  describe("card_block", () => {
    const validate = compileDef("card_block");

    it("accepts card with only title", () => {
      expect(validate({ type: "card", title: { type: "plain_text", text: "Card" } })).toBe(true);
    });

    it("accepts card with all fields", () => {
      expect(
        validate({
          type: "card",
          hero_image: {
            type: "image",
            image_url: "https://e.com/h.png",
            alt_text: "h",
          },
          icon: {
            type: "image",
            image_url: "https://e.com/i.png",
            alt_text: "i",
          },
          title: { type: "plain_text", text: "T" },
          subtitle: { type: "plain_text", text: "S" },
          body: { type: "mrkdwn", text: "B" },
          subtext: { type: "plain_text", text: "12 people accepted" },
          actions: [button],
        }),
      ).toBe(true);
    });

    it("rejects card with no required fields", () => {
      expect(validate({ type: "card" })).toBe(false);
    });

    it("rejects title > 150 chars", () => {
      expect(
        validate({
          type: "card",
          title: { type: "plain_text", text: "x".repeat(151) },
        }),
      ).toBe(false);
    });

    it("rejects body > 200 chars", () => {
      expect(
        validate({
          type: "card",
          body: { type: "mrkdwn", text: "x".repeat(201) },
        }),
      ).toBe(false);
    });

    it("accepts a mrkdwn subtext of 200 chars and rejects 201", () => {
      const card = (length: number) => ({
        type: "card",
        title: { type: "plain_text", text: "T" },
        subtext: { type: "mrkdwn", text: "x".repeat(length) },
      });
      expect(validate(card(200))).toBe(true);
      expect(validate(card(201))).toBe(false);
    });

    it("accepts a slack_icon with a documented name", () => {
      const card = (slack_icon: unknown) => ({ type: "card", title: { type: "plain_text", text: "T" }, slack_icon });
      expect(validate(card({ type: "icon", name: "calendar" }))).toBe(true);
      expect(validate(card({ type: "icon", name: "not-an-icon" }))).toBe(false);
      expect(validate(card({ type: "icon" }))).toBe(false);
      expect(validate(card({ name: "calendar" }))).toBe(false);
    });

    it("rejects a card with both icon and slack_icon", () => {
      expect(
        validate({
          type: "card",
          title: { type: "plain_text", text: "T" },
          icon: { type: "image", image_url: "https://e.com/i.png", alt_text: "i" },
          slack_icon: { type: "icon", name: "calendar" },
        }),
      ).toBe(false);
    });

    it("rejects a card with only a slack_icon", () => {
      expect(validate({ type: "card", slack_icon: { type: "icon", name: "calendar" } })).toBe(false);
    });

    it("accepts 3 buttons and rejects 4", () => {
      const card = (count: number) => ({
        type: "card",
        actions: Array.from({ length: count }, (_, i) => ({ ...button, action_id: `a${i}` })),
      });
      expect(validate(card(3))).toBe(true);
      expect(validate(card(4))).toBe(false);
    });

    it("rejects a card with only a subtext", () => {
      expect(validate({ type: "card", subtext: { type: "plain_text", text: "S" } })).toBe(false);
    });
  });

  describe("carousel_block", () => {
    const validate = compileDef("carousel_block");
    const card = { type: "card", title: { type: "plain_text", text: "T" } };

    it("accepts 1 card", () => {
      expect(validate({ type: "carousel", elements: [card] })).toBe(true);
    });

    it("accepts 10 cards", () => {
      expect(validate({ type: "carousel", elements: Array(10).fill(card) })).toBe(true);
    });

    it("rejects empty", () => {
      expect(validate({ type: "carousel", elements: [] })).toBe(false);
    });

    it("rejects 11 cards", () => {
      expect(validate({ type: "carousel", elements: Array(11).fill(card) })).toBe(false);
    });

    it("rejects non-card elements", () => {
      expect(validate({ type: "carousel", elements: [{ type: "divider" }] })).toBe(false);
    });
  });

  describe("auth_provider_block", () => {
    const validate = compileDef("auth_provider_block");
    const name = { type: "plain_text", text: "Acme" };
    const minimal = { type: "auth_provider", value: "acme", name, is_connected: false };

    it("accepts the required fields only", () => {
      expect(validate(minimal)).toBe(true);
    });

    it("accepts every field", () => {
      expect(
        validate({
          ...minimal,
          block_id: "auth1",
          is_connected: true,
          description: { type: "plain_text", text: "Search Acme docs" },
          icon_url: "https://acme.example.com/icon.png",
          auth_url: "https://acme.example.com/oauth",
          disconnect_url: "https://acme.example.com/disconnect",
          connected_identity: { type: "plain_text", text: "jane@acme.example.com" },
          connected_context: { type: "plain_text", text: "Acme Corp" },
          accessory: {
            type: "overflow",
            action_id: "acme_menu",
            options: [
              { text: { type: "plain_text", text: "Switch accounts" }, value: "switch" },
              { text: { type: "plain_text", text: "Disconnect" }, value: "disconnect" },
            ],
          },
          fallback: [{ type: "section", text: { type: "mrkdwn", text: "Connected to Acme" } }],
        }),
      ).toBe(true);
    });

    it("rejects a missing value, name or is_connected", () => {
      for (const key of ["value", "name", "is_connected"] as const) {
        const { [key]: _omitted, ...rest } = minimal;
        expect(validate(rest)).toBe(false);
      }
    });

    it("rejects a value over 150 characters and a name over 75", () => {
      expect(validate({ ...minimal, value: "v".repeat(151) })).toBe(false);
      expect(validate({ ...minimal, name: { type: "plain_text", text: "n".repeat(76) } })).toBe(false);
    });

    it("rejects a non-https auth_url", () => {
      expect(validate({ ...minimal, auth_url: "http://acme.example.com/oauth" })).toBe(false);
    });

    it("rejects an accessory that isn't an overflow menu", () => {
      expect(validate({ ...minimal, accessory: button })).toBe(false);
    });
  });

  describe("question_block", () => {
    const validate = compileDef("question_block");
    const question = {
      question: "Where should I deploy this build?",
      header: "Environment",
      options: [{ label: "Staging" }, { label: "Production" }],
    };
    const minimal = { type: "question", questions: [question] };
    const withQuestion = (fields: object) => ({ type: "question", questions: [{ ...question, ...fields }] });

    it("accepts the required fields only", () => {
      expect(validate(minimal)).toBe(true);
    });

    it("accepts multi_select, option descriptions and previews", () => {
      const options = [
        { label: "Staging", description: "For QA", preview: "slack deploy --env staging" },
        { label: "Production" },
      ];
      expect(validate({ ...withQuestion({ multi_select: true, options }), block_id: "deploy_questions" })).toBe(true);
    });

    it("accepts an answered block read back from Slack", () => {
      expect(
        validate({
          ...minimal,
          submitted: true,
          answered_by: "U12345678",
          answers: [
            {
              question: question.question,
              answer: "",
              header: "Environment",
              selected_options: [],
              other_text: null,
            },
          ],
          fallback: [{ type: "section", text: { type: "mrkdwn", text: "Skipped" } }],
        }),
      ).toBe(true);
    });

    it("rejects a missing question, header or options", () => {
      for (const key of ["question", "header", "options"] as const) {
        const { [key]: _omitted, ...rest } = question;
        expect(validate({ type: "question", questions: [rest] })).toBe(false);
      }
    });

    it("requires 1-10 questions and 2-10 options", () => {
      expect(validate({ type: "question", questions: [] })).toBe(false);
      expect(validate({ type: "question", questions: Array(10).fill(question) })).toBe(true);
      expect(validate({ type: "question", questions: Array(11).fill(question) })).toBe(false);
      expect(validate(withQuestion({ options: [{ label: "Only" }] }))).toBe(false);
      expect(validate(withQuestion({ options: Array(10).fill({ label: "L" }) }))).toBe(true);
      expect(validate(withQuestion({ options: Array(11).fill({ label: "L" }) }))).toBe(false);
    });

    it("enforces every text limit", () => {
      const option = (fields: object) => withQuestion({ options: [{ label: "A", ...fields }, { label: "B" }] });
      const limits: [(text: string) => unknown, number][] = [
        [(text) => withQuestion({ question: text }), 500],
        [(text) => withQuestion({ header: text }), 30],
        [(label) => option({ label }), 75],
        [(description) => option({ description }), 200],
        [(preview) => option({ preview }), 2000],
      ];
      for (const [build, max] of limits) {
        expect(validate(build("x".repeat(max)))).toBe(true);
        expect(validate(build("x".repeat(max + 1)))).toBe(false);
      }
    });

    it("rejects text objects in place of strings", () => {
      expect(validate(withQuestion({ header: { type: "plain_text", text: "Environment" } }))).toBe(false);
    });
  });

  describe("layout_block", () => {
    const validate = compileDef("layout_block");
    const section = (text: string) => ({ type: "section", text: { type: "mrkdwn", text } });
    const row = (...blocks: unknown[]) => ({ items: blocks.map((block) => ({ block })) });
    const minimal = { type: "layout", label: "Deal summary", rows: [row(section("Stage"))] };

    it("accepts a minimal layout", () => {
      expect(validate(minimal)).toBe(true);
    });

    it("accepts every documented field", () => {
      expect(
        validate({
          type: "layout",
          block_id: "deal",
          label: "Deal summary",
          is_label_visible: true,
          grid_lines: "rows",
          rows: [
            row(section("Stage"), section("Amount"), section("Close")),
            row(section("Next steps")),
            {
              items: [
                {
                  block: { type: "actions", elements: [button] },
                  width: "narrow",
                  horizontal_alignment: "end",
                },
              ],
            },
          ],
          fallback: [section("Stage: Proposal"), { type: "divider" }],
        }),
      ).toBe(true);
    });

    it("accepts a container child holding blocks", () => {
      const container = { type: "container", title: { type: "plain_text", text: "C" }, child_blocks: [section("x")] };
      expect(validate({ ...minimal, rows: [row(container)] })).toBe(true);
    });

    it("rejects a missing label or rows, and a label over 150 characters", () => {
      expect(validate({ type: "layout", rows: minimal.rows })).toBe(false);
      expect(validate({ type: "layout", label: "L" })).toBe(false);
      expect(validate({ ...minimal, label: "l".repeat(151) })).toBe(false);
    });

    it("rejects 0 or 6 rows, and 0 or 4 items in a row", () => {
      expect(validate({ ...minimal, rows: [] })).toBe(false);
      expect(validate({ ...minimal, rows: Array.from({ length: 6 }, () => row(section("r"))) })).toBe(false);
      expect(validate({ ...minimal, rows: [{ items: [] }] })).toBe(false);
      expect(validate({ ...minimal, rows: [row(section("a"), section("b"), section("c"), section("d"))] })).toBe(false);
    });

    it("rejects a markdown or layout child", () => {
      expect(validate({ ...minimal, rows: [row({ type: "markdown", text: "**hi**" })] })).toBe(false);
      expect(validate({ ...minimal, rows: [row(minimal)] })).toBe(false);
    });

    it("rejects an unknown width, alignment or grid_lines value", () => {
      expect(validate({ ...minimal, rows: [{ items: [{ block: section("a"), width: "full" }] }] })).toBe(false);
      expect(validate({ ...minimal, rows: [{ items: [{ block: section("a"), horizontal_alignment: "left" }] }] })).toBe(
        false,
      );
      expect(validate({ ...minimal, grid_lines: "columns" })).toBe(false);
    });

    it("rejects a fallback block outside the stable set", () => {
      expect(validate({ ...minimal, fallback: [{ type: "actions", elements: [button] }] })).toBe(false);
    });
  });

  describe("container_block", () => {
    const validate = compileDef("container_block");
    const title = { type: "plain_text", text: "Bulk update" };
    const section = { type: "section", text: { type: "mrkdwn", text: "row" } };

    it("accepts a minimal container", () => {
      expect(validate({ type: "container", title, child_blocks: [section] })).toBe(true);
    });

    it("accepts all documented optional fields", () => {
      expect(
        validate({
          type: "container",
          block_id: "c1",
          title,
          subtitle: { type: "plain_text", text: "Review changes" },
          icon: { type: "image", alt_text: "i", image_url: "https://example.com/i.png" },
          width: "wide",
          is_collapsible: true,
          default_collapsed: true,
          child_blocks: [section, { type: "divider" }],
        }),
      ).toBe(true);
    });

    it("accepts each documented child block type", () => {
      const children = [
        { type: "actions", elements: [button] },
        { type: "context", elements: [{ type: "mrkdwn", text: "c" }] },
        { type: "divider" },
        { type: "header", text: { type: "plain_text", text: "H" } },
        section,
      ];
      expect(validate({ type: "container", title, child_blocks: children })).toBe(true);
    });

    it("rejects missing title and missing child_blocks", () => {
      expect(validate({ type: "container", child_blocks: [section] })).toBe(false);
      expect(validate({ type: "container", title })).toBe(false);
    });

    describe("rich_text_title", () => {
      const richTextTitle = {
        type: "rich_text",
        elements: [{ type: "rich_text_section", elements: [{ type: "text", text: "Bulk", style: { bold: true } }] }],
      };

      it("accepts rich_text_title in place of title", () => {
        expect(validate({ type: "container", rich_text_title: richTextTitle, child_blocks: [section] })).toBe(true);
      });

      it("accepts both title and rich_text_title (rich_text_title takes precedence in Slack)", () => {
        expect(validate({ type: "container", title, rich_text_title: richTextTitle, child_blocks: [section] })).toBe(
          true,
        );
      });

      it("rejects a rich_text_title that is not a rich_text block", () => {
        expect(validate({ type: "container", rich_text_title: title, child_blocks: [section] })).toBe(false);
        expect(
          validate({ type: "container", rich_text_title: { type: "section", text: title }, child_blocks: [section] }),
        ).toBe(false);
      });

      it("reports a missing-title error when neither title nor rich_text_title is set", () => {
        const result = validateBlockKit([{ type: "container", child_blocks: [section] }]);
        expect(result.valid).toBe(false);
        expect(result.errors).toContain("blocks[0]: missing required property 'title'");
        expect(result.errors).toContain("blocks[0]: missing required property 'rich_text_title'");
      });
    });

    it("accepts has_header_divider on non-collapsible and collapsible containers", () => {
      expect(validate({ type: "container", title, has_header_divider: true, child_blocks: [section] })).toBe(true);
      // Slack ignores it when collapsible; the payload is still valid.
      expect(
        validate({ type: "container", title, is_collapsible: true, has_header_divider: true, child_blocks: [section] }),
      ).toBe(true);
    });

    it("rejects a non-boolean has_header_divider", () => {
      expect(validate({ type: "container", title, has_header_divider: "yes", child_blocks: [section] })).toBe(false);
    });

    it("rejects empty and >10 child_blocks", () => {
      expect(validate({ type: "container", title, child_blocks: [] })).toBe(false);
      expect(validate({ type: "container", title, child_blocks: Array(11).fill(section) })).toBe(false);
    });

    it("rejects a nested container child (no nesting)", () => {
      const nested = { type: "container", title, child_blocks: [section] };
      expect(validate({ type: "container", title, child_blocks: [nested] })).toBe(false);
    });

    it("rejects a title > 150 chars", () => {
      expect(
        validate({ type: "container", title: { type: "plain_text", text: "x".repeat(151) }, child_blocks: [section] }),
      ).toBe(false);
    });

    it("rejects an invalid width", () => {
      expect(validate({ type: "container", title, width: "huge", child_blocks: [section] })).toBe(false);
    });

    it("accepts an mrkdwn subtitle", () => {
      expect(
        validate({
          type: "container",
          title,
          subtitle: { type: "mrkdwn", text: "*3* pending" },
          child_blocks: [section],
        }),
      ).toBe(true);
    });

    it("rejects an mrkdwn title (title is plain_text only)", () => {
      expect(validate({ type: "container", title: { type: "mrkdwn", text: "nope" }, child_blocks: [section] })).toBe(
        false,
      );
    });

    it("rejects a subtitle > 150 chars in either text type", () => {
      for (const t of ["plain_text", "mrkdwn"]) {
        expect(
          validate({ type: "container", title, subtitle: { type: t, text: "x".repeat(151) }, child_blocks: [section] }),
        ).toBe(false);
      }
    });

    it("rejects default_collapsed without is_collapsible: true", () => {
      expect(validate({ type: "container", title, default_collapsed: true, child_blocks: [section] })).toBe(false);
      expect(
        validate({
          type: "container",
          title,
          is_collapsible: false,
          default_collapsed: true,
          child_blocks: [section],
        }),
      ).toBe(false);
    });

    it("rejects additionalProperties", () => {
      expect(validate({ type: "container", title, child_blocks: [section], extra: 1 })).toBe(false);
    });
  });

  describe("context_block", () => {
    const validate = compileDef("context_block");

    it("accepts image + text elements", () => {
      expect(
        validate({
          type: "context",
          elements: [
            { type: "image", image_url: "https://e.com/x.png", alt_text: "x" },
            { type: "mrkdwn", text: "hi" },
          ],
        }),
      ).toBe(true);
    });

    it("rejects 11 elements (max 10)", () => {
      expect(
        validate({
          type: "context",
          elements: Array(11).fill({ type: "plain_text", text: "x" }),
        }),
      ).toBe(false);
    });

    it("rejects empty elements", () => {
      expect(validate({ type: "context", elements: [] })).toBe(false);
    });

    it("rejects a non-image/text element (button)", () => {
      expect(validate({ type: "context", elements: [button] })).toBe(false);
    });
  });

  describe("context_actions_block", () => {
    const validate = compileDef("context_actions_block");
    const iconBtn = {
      type: "icon_button",
      icon: "trash",
      text: { type: "plain_text", text: "del" },
    };
    const feedbackBtn = {
      type: "feedback_buttons",
      positive_button: {
        text: { type: "plain_text", text: "👍" },
        value: "up",
      },
      negative_button: {
        text: { type: "plain_text", text: "👎" },
        value: "down",
      },
    };

    it("accepts icon_button + feedback_buttons", () => {
      expect(validate({ type: "context_actions", elements: [iconBtn, feedbackBtn] })).toBe(true);
    });

    it("rejects 6 elements (max 5)", () => {
      expect(validate({ type: "context_actions", elements: Array(6).fill(iconBtn) })).toBe(false);
    });

    it("rejects a regular button inside", () => {
      expect(validate({ type: "context_actions", elements: [button] })).toBe(false);
    });
  });

  describe("data_table_block", () => {
    const validate = compileDef("data_table_block");
    const header = [
      { type: "raw_text", text: "Name" },
      { type: "raw_text", text: "Count" },
    ];
    const dataRow = [
      { type: "raw_text", text: "ana" },
      { type: "raw_number", value: 7, text: "7" },
    ];

    it("accepts a minimal data table (header + one data row)", () => {
      expect(validate({ type: "data_table", caption: "Stats", rows: [header, dataRow] })).toBe(true);
    });

    it("accepts all documented optional fields and a rich_text cell", () => {
      expect(
        validate({
          type: "data_table",
          block_id: "dt1",
          caption: "Stats",
          page_size: 20,
          row_header_column_index: 0,
          rows: [
            header,
            [
              { type: "raw_text", text: "ana" },
              {
                type: "rich_text",
                elements: [
                  { type: "rich_text_section", elements: [{ type: "text", text: "7", style: { bold: true } }] },
                ],
              },
            ],
          ],
        }),
      ).toBe(true);
    });

    it("requires type, caption, and rows", () => {
      expect(validate({ type: "data_table", rows: [header, dataRow] })).toBe(false);
      expect(validate({ type: "data_table", caption: "Stats" })).toBe(false);
    });

    it("rejects an empty caption", () => {
      expect(validate({ type: "data_table", caption: "", rows: [header, dataRow] })).toBe(false);
    });

    it("rejects fewer than 2 rows (header + at least one data row)", () => {
      expect(validate({ type: "data_table", caption: "Stats", rows: [header] })).toBe(false);
    });

    it("accepts 201 rows (header + 200 data rows) and rejects 202", () => {
      const rows = (n: number) => [header, ...Array.from({ length: n - 1 }, () => dataRow)];
      expect(validate({ type: "data_table", caption: "Stats", rows: rows(201) })).toBe(true);
      expect(validate({ type: "data_table", caption: "Stats", rows: rows(202) })).toBe(false);
    });

    it("rejects more than 20 cells per row", () => {
      const wideRow = Array.from({ length: 21 }, () => ({ type: "raw_text", text: "x" }));
      expect(validate({ type: "data_table", caption: "Stats", rows: [wideRow, wideRow] })).toBe(false);
    });

    it("rejects page_size out of 1–100 range", () => {
      expect(validate({ type: "data_table", caption: "Stats", page_size: 0, rows: [header, dataRow] })).toBe(false);
      expect(validate({ type: "data_table", caption: "Stats", page_size: 101, rows: [header, dataRow] })).toBe(false);
    });

    it("rejects a raw_number cell without a numeric value", () => {
      const bad = [
        { type: "raw_text", text: "ana" },
        { type: "raw_number", text: "7" },
      ];
      expect(validate({ type: "data_table", caption: "Stats", rows: [header, bad] })).toBe(false);
    });

    it("rejects an unknown cell type and additionalProperties", () => {
      const badCell = [
        { type: "raw_text", text: "ana" },
        { type: "mrkdwn", text: "7" },
      ];
      expect(validate({ type: "data_table", caption: "Stats", rows: [header, badCell] })).toBe(false);
      expect(validate({ type: "data_table", caption: "Stats", rows: [header, dataRow], extra: 1 })).toBe(false);
    });

    describe("action_cell", () => {
      const actionButton = {
        type: "button",
        text: { type: "plain_text", text: "Mark done" },
        action_id: "mark_done",
        value: "task_123",
      };
      const tableWith = (cell: unknown) => ({
        type: "data_table",
        caption: "Tasks",
        rows: [header, [{ type: "raw_text", text: "ana" }, cell]],
      });

      it("accepts a button element with and without a fallback", () => {
        expect(validate(tableWith({ type: "action_cell", element: actionButton }))).toBe(true);
        expect(
          validate(
            tableWith({ type: "action_cell", element: actionButton, fallback: { type: "raw_text", text: "Open" } }),
          ),
        ).toBe(true);
        expect(
          validate(
            tableWith({
              type: "action_cell",
              element: actionButton,
              fallback: { type: "raw_number", value: 1, text: "1" },
            }),
          ),
        ).toBe(true);
      });

      it("rejects a missing element", () => {
        expect(validate(tableWith({ type: "action_cell", fallback: { type: "raw_text", text: "Open" } }))).toBe(false);
      });

      it("rejects a non-button element", () => {
        const overflow = {
          type: "overflow",
          action_id: "more",
          options: [
            { text: { type: "plain_text", text: "a" }, value: "a" },
            { text: { type: "plain_text", text: "b" }, value: "b" },
          ],
        };
        const iconButton = { type: "icon_button", icon: "trash", text: { type: "plain_text", text: "Delete" } };
        expect(validate(tableWith({ type: "action_cell", element: overflow }))).toBe(false);
        expect(validate(tableWith({ type: "action_cell", element: iconButton }))).toBe(false);
      });

      it("rejects an invalid button", () => {
        const longLabel = { ...actionButton, text: { type: "plain_text", text: "x".repeat(76) } };
        expect(validate(tableWith({ type: "action_cell", element: longLabel }))).toBe(false);
      });

      it("rejects a fallback that is not a raw_text or raw_number cell", () => {
        const richFallback = {
          type: "rich_text",
          elements: [{ type: "rich_text_section", elements: [{ type: "text", text: "Open" }] }],
        };
        expect(validate(tableWith({ type: "action_cell", element: actionButton, fallback: richFallback }))).toBe(false);
        expect(
          validate(
            tableWith({
              type: "action_cell",
              element: actionButton,
              fallback: { type: "action_cell", element: actionButton },
            }),
          ),
        ).toBe(false);
        expect(
          validate(tableWith({ type: "action_cell", element: actionButton, fallback: { type: "raw_text", text: "" } })),
        ).toBe(false);
      });

      it("rejects additionalProperties", () => {
        expect(validate(tableWith({ type: "action_cell", element: actionButton, text: "Mark done" }))).toBe(false);
      });
    });
  });

  describe("data_visualization_block", () => {
    const validate = compileDef("data_visualization_block");
    const axisConfig = { categories: ["Mon", "Tue"], x_label: "Day", y_label: "Users" };
    const series = (name: string) => ({
      name,
      data: [
        { label: "Mon", value: 800 },
        { label: "Tue", value: 920 },
      ],
    });
    // A structurally valid cartesian chart of the given type.
    const cartesian = (type: string) => ({
      type: "data_visualization",
      title: "T",
      chart: { type, series: [series("Desktop")], axis_config: axisConfig },
    });

    it("accepts a multi-series line chart with axis_config", () => {
      expect(
        validate({
          type: "data_visualization",
          block_id: "viz-line-multi",
          title: "Weekly active users by platform",
          chart: { type: "line", series: [series("Desktop"), series("Mobile")], axis_config: axisConfig },
        }),
      ).toBe(true);
    });

    it("accepts line, bar, and area charts", () => {
      for (const type of ["line", "bar", "area"]) {
        expect(validate(cartesian(type))).toBe(true);
      }
    });

    it("accepts negative data-point values (zero-baseline charts)", () => {
      expect(
        validate({
          type: "data_visualization",
          title: "Net revenue delta",
          chart: {
            type: "line",
            series: [
              {
                name: "Delta",
                data: [
                  { label: "Mon", value: -120 },
                  { label: "Tue", value: 80 },
                ],
              },
            ],
            axis_config: { categories: ["Mon", "Tue"], x_label: "Day", y_label: "Delta ($)" },
          },
        }),
      ).toBe(true);
    });

    it("accepts a pie chart with segments", () => {
      expect(
        validate({
          type: "data_visualization",
          title: "Plan distribution by tier",
          chart: {
            type: "pie",
            segments: [
              { label: "Free", value: 4200 },
              { label: "Pro", value: 2300 },
            ],
          },
        }),
      ).toBe(true);
    });

    it("accepts 6 series and 6 segments (the maxima)", () => {
      expect(
        validate({
          type: "data_visualization",
          title: "T",
          chart: { type: "bar", series: Array.from({ length: 6 }, (_, i) => series(`s${i}`)), axis_config: axisConfig },
        }),
      ).toBe(true);
      expect(
        validate({
          type: "data_visualization",
          title: "T",
          chart: { type: "pie", segments: Array.from({ length: 6 }, (_, i) => ({ label: `s${i}`, value: 1 })) },
        }),
      ).toBe(true);
    });

    it("rejects missing title", () => {
      expect(validate({ type: "data_visualization", chart: cartesian("line").chart })).toBe(false);
    });

    it("rejects title > 50 chars", () => {
      expect(validate({ ...cartesian("line"), title: "x".repeat(51) })).toBe(false);
    });

    it("rejects missing chart", () => {
      expect(validate({ type: "data_visualization", title: "T" })).toBe(false);
    });

    it("rejects an unknown chart type", () => {
      expect(
        validate({ type: "data_visualization", title: "T", chart: { type: "scatter", series: [series("S")] } }),
      ).toBe(false);
    });

    it("rejects a cartesian chart without axis_config (required)", () => {
      expect(validate({ type: "data_visualization", title: "T", chart: { type: "line", series: [series("S")] } })).toBe(
        false,
      );
    });

    it("rejects axis_config without categories", () => {
      expect(
        validate({
          type: "data_visualization",
          title: "T",
          chart: { type: "line", series: [series("S")], axis_config: { x_label: "Day" } },
        }),
      ).toBe(false);
    });

    it("rejects a pie chart that uses series instead of segments", () => {
      expect(validate({ type: "data_visualization", title: "T", chart: { type: "pie", series: [series("S")] } })).toBe(
        false,
      );
    });

    it("rejects a cartesian chart that uses segments instead of series", () => {
      expect(
        validate({
          type: "data_visualization",
          title: "T",
          chart: { type: "line", segments: [{ label: "Free", value: 1 }] },
        }),
      ).toBe(false);
    });

    it("rejects empty / oversized series and segments", () => {
      expect(
        validate({
          type: "data_visualization",
          title: "T",
          chart: { type: "bar", series: [], axis_config: axisConfig },
        }),
      ).toBe(false);
      expect(
        validate({
          type: "data_visualization",
          title: "T",
          chart: { type: "bar", series: Array.from({ length: 7 }, (_, i) => series(`s${i}`)), axis_config: axisConfig },
        }),
      ).toBe(false);
      expect(
        validate({
          type: "data_visualization",
          title: "T",
          chart: { type: "pie", segments: Array.from({ length: 7 }, (_, i) => ({ label: `s${i}`, value: 1 })) },
        }),
      ).toBe(false);
    });

    it("rejects a series with empty data or > 20 data points", () => {
      expect(
        validate({
          type: "data_visualization",
          title: "T",
          chart: { type: "bar", series: [{ name: "S", data: [] }], axis_config: axisConfig },
        }),
      ).toBe(false);
      const tooManyPoints = Array.from({ length: 21 }, (_, i) => ({ label: `c${i}`, value: i }));
      expect(
        validate({
          type: "data_visualization",
          title: "T",
          chart: { type: "bar", series: [{ name: "S", data: tooManyPoints }], axis_config: axisConfig },
        }),
      ).toBe(false);
    });

    it("rejects a pie segment value that is not greater than 0", () => {
      for (const value of [0, -5]) {
        expect(
          validate({
            type: "data_visualization",
            title: "T",
            chart: { type: "pie", segments: [{ label: "Free", value }] },
          }),
        ).toBe(false);
      }
    });

    it("rejects strings over their documented max length", () => {
      // series name max 20, data-point label max 20, category max 20, x_label max 50
      expect(
        validate({
          type: "data_visualization",
          title: "T",
          chart: { type: "bar", series: [series("x".repeat(21))], axis_config: axisConfig },
        }),
      ).toBe(false);
      expect(
        validate({
          type: "data_visualization",
          title: "T",
          chart: {
            type: "bar",
            series: [{ name: "S", data: [{ label: "x".repeat(21), value: 1 }] }],
            axis_config: axisConfig,
          },
        }),
      ).toBe(false);
      expect(
        validate({
          type: "data_visualization",
          title: "T",
          chart: { type: "bar", series: [series("S")], axis_config: { categories: ["x".repeat(21)] } },
        }),
      ).toBe(false);
      expect(
        validate({
          type: "data_visualization",
          title: "T",
          chart: { type: "bar", series: [series("S")], axis_config: { categories: ["Mon"], x_label: "x".repeat(51) } },
        }),
      ).toBe(false);
    });

    it("rejects more than 20 categories", () => {
      const categories = (n: number) => Array.from({ length: n }, (_, i) => `c${i}`);
      expect(
        validate({
          type: "data_visualization",
          title: "T",
          chart: { type: "bar", series: [series("S")], axis_config: { categories: categories(20) } },
        }),
      ).toBe(true);
      expect(
        validate({
          type: "data_visualization",
          title: "T",
          chart: { type: "bar", series: [series("S")], axis_config: { categories: categories(21) } },
        }),
      ).toBe(false);
    });

    it("rejects a non-numeric data-point value", () => {
      expect(
        validate({
          type: "data_visualization",
          title: "T",
          chart: {
            type: "bar",
            series: [{ name: "S", data: [{ label: "Mon", value: "800" }] }],
            axis_config: axisConfig,
          },
        }),
      ).toBe(false);
    });

    it("rejects additionalProperties on the block", () => {
      expect(validate({ ...cartesian("line"), extra: 1 })).toBe(false);
    });
  });

  describe("divider_block", () => {
    const validate = compileDef("divider_block");

    it("accepts bare divider", () => {
      expect(validate({ type: "divider" })).toBe(true);
    });

    it("accepts divider with block_id", () => {
      expect(validate({ type: "divider", block_id: "d1" })).toBe(true);
    });

    it("rejects additionalProperties", () => {
      expect(validate({ type: "divider", text: "nope" })).toBe(false);
    });

    it("rejects block_id > 255 chars", () => {
      expect(validate({ type: "divider", block_id: "x".repeat(256) })).toBe(false);
    });
  });

  describe("file_block", () => {
    const validate = compileDef("file_block");

    it("accepts file block with source: remote", () => {
      expect(validate({ type: "file", external_id: "F1", source: "remote" })).toBe(true);
    });

    it('rejects any source other than "remote"', () => {
      expect(validate({ type: "file", external_id: "F1", source: "local" })).toBe(false);
    });

    it("rejects missing external_id", () => {
      expect(validate({ type: "file", source: "remote" })).toBe(false);
    });
  });

  describe("header_block", () => {
    const validate = compileDef("header_block");

    it("accepts plain_text header", () => {
      expect(validate({ type: "header", text: { type: "plain_text", text: "H" } })).toBe(true);
    });

    it("rejects mrkdwn header", () => {
      expect(validate({ type: "header", text: { type: "mrkdwn", text: "H" } })).toBe(false);
    });

    it("rejects text > 150 chars", () => {
      expect(
        validate({
          type: "header",
          text: { type: "plain_text", text: "x".repeat(151) },
        }),
      ).toBe(false);
    });

    it("accepts level: 1", () => {
      expect(validate({ type: "header", text: { type: "plain_text", text: "H" }, level: 1 })).toBe(true);
    });

    it("accepts level: 4", () => {
      expect(validate({ type: "header", text: { type: "plain_text", text: "H" }, level: 4 })).toBe(true);
    });

    it("rejects level: 0", () => {
      expect(validate({ type: "header", text: { type: "plain_text", text: "H" }, level: 0 })).toBe(false);
    });

    it("rejects level: 5", () => {
      expect(validate({ type: "header", text: { type: "plain_text", text: "H" }, level: 5 })).toBe(false);
    });

    it("rejects level as string", () => {
      expect(validate({ type: "header", text: { type: "plain_text", text: "H" }, level: "2" })).toBe(false);
    });

    it("rejects non-integer level", () => {
      expect(validate({ type: "header", text: { type: "plain_text", text: "H" }, level: 2.5 })).toBe(false);
    });
  });

  describe("image_block", () => {
    const validate = compileDef("image_block");

    it("accepts image_url variant", () => {
      expect(
        validate({
          type: "image",
          image_url: "https://e.com/x.png",
          alt_text: "x",
        }),
      ).toBe(true);
    });

    it("accepts slack_file variant (url)", () => {
      expect(
        validate({
          type: "image",
          slack_file: { url: "https://e.com/f.png" },
          alt_text: "x",
        }),
      ).toBe(true);
    });

    it("accepts slack_file variant (id)", () => {
      expect(validate({ type: "image", slack_file: { id: "F1" }, alt_text: "x" })).toBe(true);
    });

    it("rejects both image_url and slack_file", () => {
      expect(
        validate({
          type: "image",
          image_url: "https://e.com/x.png",
          slack_file: { id: "F1" },
          alt_text: "x",
        }),
      ).toBe(false);
    });

    it("rejects neither image_url nor slack_file", () => {
      expect(validate({ type: "image", alt_text: "x" })).toBe(false);
    });

    it("rejects alt_text > 2000 chars", () => {
      expect(
        validate({
          type: "image",
          image_url: "https://e.com/x.png",
          alt_text: "x".repeat(2001),
        }),
      ).toBe(false);
    });

    it("rejects image_url > 3000 chars", () => {
      expect(
        validate({
          type: "image",
          image_url: `https://e.com/${"x".repeat(3000)}`,
          alt_text: "x",
        }),
      ).toBe(false);
    });
  });

  describe("input_block", () => {
    const validate = compileDef("input_block");
    const base = {
      type: "input",
      label: { type: "plain_text", text: "L" },
      element: { type: "plain_text_input", action_id: "a" },
    };

    it("accepts minimal input block", () => {
      expect(validate(base)).toBe(true);
    });

    it("accepts with all optional fields", () => {
      expect(
        validate({
          ...base,
          hint: { type: "plain_text", text: "h" },
          optional: true,
          dispatch_action: true,
          block_id: "b1",
        }),
      ).toBe(true);
    });

    it("rejects dispatch_action: true with file_input element", () => {
      expect(
        validate({
          type: "input",
          label: { type: "plain_text", text: "L" },
          element: { type: "file_input", action_id: "f" },
          dispatch_action: true,
        }),
      ).toBe(false);
    });

    it("accepts dispatch_action: false with file_input element", () => {
      expect(
        validate({
          type: "input",
          label: { type: "plain_text", text: "L" },
          element: { type: "file_input", action_id: "f" },
          dispatch_action: false,
        }),
      ).toBe(true);
    });

    it("rejects missing element", () => {
      expect(validate({ type: "input", label: { type: "plain_text", text: "L" } })).toBe(false);
    });

    it("rejects mrkdwn label", () => {
      expect(validate({ ...base, label: { type: "mrkdwn", text: "L" } })).toBe(false);
    });
  });

  describe("markdown_block", () => {
    const validate = compileDef("markdown_block");

    it("accepts minimal markdown", () => {
      expect(validate({ type: "markdown", text: "hi" })).toBe(true);
    });

    it("rejects empty text", () => {
      expect(validate({ type: "markdown", text: "" })).toBe(false);
    });

    it("rejects text > 12000 chars", () => {
      expect(validate({ type: "markdown", text: "x".repeat(12001) })).toBe(false);
    });

    it("accepts text at 12000 char boundary", () => {
      expect(validate({ type: "markdown", text: "x".repeat(12000) })).toBe(true);
    });
  });

  describe("plan_block", () => {
    const validate = compileDef("plan_block");

    it("accepts plan with string title", () => {
      expect(validate({ type: "plan", title: "Planning" })).toBe(true);
    });

    it("accepts plan with plain_text title", () => {
      expect(
        validate({
          type: "plan",
          title: { type: "plain_text", text: "Planning" },
        }),
      ).toBe(true);
    });

    it("accepts plan with tasks", () => {
      expect(
        validate({
          type: "plan",
          title: "Planning",
          tasks: [{ task_id: "t1", title: "Do thing", status: "pending" }],
        }),
      ).toBe(true);
    });

    it("rejects plan with invalid task status", () => {
      expect(
        validate({
          type: "plan",
          title: "P",
          tasks: [{ task_id: "t1", title: "T", status: "maybe" }],
        }),
      ).toBe(false);
    });
  });

  describe("rich_text_block", () => {
    const validate = compileDef("rich_text_block");

    it("accepts minimal", () => {
      expect(
        validate({
          type: "rich_text",
          elements: [
            {
              type: "rich_text_section",
              elements: [{ type: "text", text: "hi" }],
            },
          ],
        }),
      ).toBe(true);
    });

    it("accepts empty elements (Slack allows this)", () => {
      expect(validate({ type: "rich_text", elements: [] })).toBe(true);
    });

    it("rejects a non-rich-text container in elements", () => {
      expect(validate({ type: "rich_text", elements: [{ type: "section" }] })).toBe(false);
    });
  });

  describe("section_block", () => {
    const validate = compileDef("section_block");

    it("accepts section with text only", () => {
      expect(validate({ type: "section", text: { type: "mrkdwn", text: "hi" } })).toBe(true);
    });

    it("accepts section with fields only", () => {
      expect(
        validate({
          type: "section",
          fields: [{ type: "mrkdwn", text: "f1" }],
        }),
      ).toBe(true);
    });

    it("accepts section with text AND fields", () => {
      expect(
        validate({
          type: "section",
          text: { type: "mrkdwn", text: "hi" },
          fields: [{ type: "mrkdwn", text: "f1" }],
        }),
      ).toBe(true);
    });

    it("rejects section with neither text nor fields", () => {
      expect(validate({ type: "section" })).toBe(false);
    });

    it("rejects 11 fields (max 10)", () => {
      expect(
        validate({
          type: "section",
          fields: Array(11).fill({ type: "mrkdwn", text: "f" }),
        }),
      ).toBe(false);
    });

    it("rejects field text > 2000 chars", () => {
      expect(
        validate({
          type: "section",
          fields: [{ type: "mrkdwn", text: "x".repeat(2001) }],
        }),
      ).toBe(false);
    });

    it("rejects text > 3000 chars", () => {
      expect(
        validate({
          type: "section",
          text: { type: "mrkdwn", text: "x".repeat(3001) },
        }),
      ).toBe(false);
    });

    it("accepts section with button accessory", () => {
      expect(
        validate({
          type: "section",
          text: { type: "mrkdwn", text: "hi" },
          accessory: button,
        }),
      ).toBe(true);
    });

    it("rejects a plain_text_input as section accessory", () => {
      expect(
        validate({
          type: "section",
          text: { type: "mrkdwn", text: "hi" },
          accessory: { type: "plain_text_input", action_id: "a" },
        }),
      ).toBe(false);
    });

    it("rejects a datetimepicker as section accessory (actions/input only per docs)", () => {
      expect(
        validate({
          type: "section",
          text: { type: "mrkdwn", text: "hi" },
          accessory: { type: "datetimepicker", action_id: "dt" },
        }),
      ).toBe(false);
    });
  });

  describe("table_block", () => {
    const validate = compileDef("table_block");
    const cell = { type: "raw_text", text: "a" };

    it("accepts minimal table", () => {
      expect(validate({ type: "table", rows: [[cell]] })).toBe(true);
    });

    it("accepts rich_text cells", () => {
      expect(
        validate({
          type: "table",
          rows: [
            [
              {
                type: "rich_text",
                elements: [
                  {
                    type: "rich_text_section",
                    elements: [{ type: "text", text: "a" }],
                  },
                ],
              },
            ],
          ],
        }),
      ).toBe(true);
    });

    it("accepts raw_number cells with and without display text", () => {
      expect(
        validate({
          type: "table",
          rows: [[cell, { type: "raw_number", value: 1200000, text: "$1.2M" }, { type: "raw_number", value: -0.5 }]],
        }),
      ).toBe(true);
    });

    it("rejects raw_number cells with a non-numeric value, empty text or no value", () => {
      expect(validate({ type: "table", rows: [[{ type: "raw_number", value: "12" }]] })).toBe(false);
      expect(validate({ type: "table", rows: [[{ type: "raw_number", value: 12, text: "" }]] })).toBe(false);
      expect(validate({ type: "table", rows: [[{ type: "raw_number", text: "12" }]] })).toBe(false);
    });

    it("rejects >100 rows", () => {
      expect(validate({ type: "table", rows: Array(101).fill([cell]) })).toBe(false);
    });

    it("rejects action_cell, which only data_table supports", () => {
      const actionCell = {
        type: "action_cell",
        element: { type: "button", text: { type: "plain_text", text: "Go" }, action_id: "go" },
      };
      expect(validate({ type: "table", rows: [[cell], [actionCell]] })).toBe(false);
    });

    it("rejects >20 cells per row", () => {
      expect(validate({ type: "table", rows: [Array(21).fill(cell)] })).toBe(false);
    });

    it("accepts column_settings with null to skip", () => {
      expect(
        validate({
          type: "table",
          rows: [[cell, cell]],
          column_settings: [{ align: "left" }, null],
        }),
      ).toBe(true);
    });

    it("rejects bad align value", () => {
      expect(
        validate({
          type: "table",
          rows: [[cell]],
          column_settings: [{ align: "middle" }],
        }),
      ).toBe(false);
    });
  });

  describe("task_card_block", () => {
    const validate = compileDef("task_card_block");

    it("accepts minimal task_card", () => {
      expect(validate({ type: "task_card", task_id: "t1", title: "Do" })).toBe(true);
    });

    it("accepts all fields", () => {
      expect(
        validate({
          type: "task_card",
          task_id: "t1",
          title: "Do",
          details: {
            type: "rich_text",
            elements: [
              {
                type: "rich_text_section",
                elements: [{ type: "text", text: "d" }],
              },
            ],
          },
          output: {
            type: "rich_text",
            elements: [
              {
                type: "rich_text_section",
                elements: [{ type: "text", text: "o" }],
              },
            ],
          },
          sources: [{ type: "url", url: "https://e.com", text: "link" }],
          status: "complete",
        }),
      ).toBe(true);
    });

    it("rejects invalid status", () => {
      expect(
        validate({
          type: "task_card",
          task_id: "t",
          title: "T",
          status: "done",
        }),
      ).toBe(false);
    });

    it("rejects missing task_id", () => {
      expect(validate({ type: "task_card", title: "T" })).toBe(false);
    });
  });

  describe("video_block", () => {
    const validate = compileDef("video_block");
    const valid = {
      type: "video",
      alt_text: "v",
      title: { type: "plain_text", text: "T" },
      thumbnail_url: "https://e.com/t.png",
      video_url: "https://e.com/v",
    };

    it("accepts minimal video", () => {
      expect(validate(valid)).toBe(true);
    });

    it("rejects non-HTTPS video_url", () => {
      expect(validate({ ...valid, video_url: "http://e.com/v" })).toBe(false);
    });

    it("rejects non-HTTPS title_url", () => {
      expect(validate({ ...valid, title_url: "http://e.com" })).toBe(false);
    });

    it("rejects author_name > 49 chars", () => {
      expect(validate({ ...valid, author_name: "x".repeat(50) })).toBe(false);
    });

    it("rejects missing required fields", () => {
      for (const f of ["alt_text", "title", "thumbnail_url", "video_url"]) {
        const copy: Record<string, unknown> = { ...valid };
        delete copy[f];
        expect(validate(copy)).toBe(false);
      }
    });
  });

  describe("unknown block type", () => {
    const validate = compileDef("block");
    it("rejects a type not in the union", () => {
      expect(validate({ type: "frobnicator" })).toBe(false);
    });
  });
});
