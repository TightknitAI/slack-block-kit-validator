import { checkQuestionUniqueness } from "../src/helpers/check-question-uniqueness";
import { validateBlockKit } from "../src/index";

const q = (question: string, header: string, labels = ["Yes", "No"]) => ({
  question,
  header,
  options: labels.map((label) => ({ label })),
});
const block = (...questions: unknown[]) => ({ type: "question", questions });

describe("checkQuestionUniqueness", () => {
  it("accepts distinct questions that share option labels", () => {
    expect(checkQuestionUniqueness([{ type: "divider" }, block(q("Ship it?", "Ship"), q("Tell QA?", "QA"))])).toEqual(
      [],
    );
  });

  it("flags a repeated question", () => {
    expect(checkQuestionUniqueness([block(q("Ship it?", "Ship"), q("Ship it?", "QA"))])).toEqual([
      "blocks[0].questions has a duplicate question 'Ship it?' (each must be unique within the block)",
    ]);
  });

  it("flags a header used three times once", () => {
    expect(checkQuestionUniqueness([block(q("A?", "Same"), q("B?", "Same"), q("C?", "Same"))])).toEqual([
      "blocks[0].questions has a duplicate header 'Same' (each must be unique within the block)",
    ]);
  });

  it("flags a repeated option label within one question", () => {
    expect(checkQuestionUniqueness([block(q("A?", "A"), q("B?", "B", ["Yes", "Yes"]))])).toEqual([
      "blocks[0].questions[1].options has a duplicate label 'Yes' (labels must be unique within a question)",
    ]);
  });

  it("allows the same question in two different blocks", () => {
    expect(checkQuestionUniqueness([block(q("A?", "A")), block(q("A?", "A"))])).toEqual([]);
  });

  it("skips malformed blocks", () => {
    expect(checkQuestionUniqueness([{ type: "question" }, block(null, { options: [null, 1] })])).toEqual([]);
  });

  it("runs as part of validateBlockKit", () => {
    const result = validateBlockKit([block(q("A?", "Same"), q("B?", "Same"))]);
    expect(result.valid).toBe(false);
    expect(result.errors).toHaveLength(1);
  });
});
