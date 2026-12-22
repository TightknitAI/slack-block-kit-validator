import { checkCardActionsMax } from "../src/helpers/check-card-actions-max";

const button = (id: string) => ({
  type: "button",
  text: { type: "plain_text", text: "Go" },
  action_id: id,
});

describe("checkCardActionsMax", () => {
  it("returns no errors when there are no card blocks", () => {
    expect(checkCardActionsMax([{ type: "section" }, { type: "divider" }])).toEqual([]);
  });

  it("returns no errors when a card has no actions", () => {
    expect(checkCardActionsMax([{ type: "card" }])).toEqual([]);
  });

  it("accepts a card with one action button", () => {
    expect(checkCardActionsMax([{ type: "card", actions: [button("a")] }])).toEqual([]);
  });

  it("accepts a card with 3 action buttons", () => {
    expect(checkCardActionsMax([{ type: "card", actions: [button("a"), button("b"), button("c")] }])).toEqual([]);
  });

  it("flags a card with 4 action buttons", () => {
    const errors = checkCardActionsMax([
      { type: "card", actions: [button("a"), button("b"), button("c"), button("d")] },
    ]);
    expect(errors).toEqual(["blocks[0].actions card blocks allow at most 3 action buttons — found 4"]);
  });

  it("flags each offending card independently", () => {
    const errors = checkCardActionsMax([
      { type: "card", actions: [button("a")] },
      { type: "section" },
      {
        type: "card",
        actions: [button("a"), button("b"), button("c"), button("d"), button("e")],
      },
      { type: "card", actions: [button("a"), button("b"), button("c"), button("d")] },
    ]);
    expect(errors).toHaveLength(2);
    expect(errors[0]).toContain("blocks[2].actions");
    expect(errors[1]).toContain("blocks[3].actions");
  });

  it("accepts an empty array", () => {
    expect(checkCardActionsMax([])).toEqual([]);
  });
});
