interface QuestionLike {
  question?: unknown;
  header?: unknown;
  options?: unknown;
}
interface QuestionBlockLike {
  type?: string;
  questions?: unknown;
}

/** Each string that occurs more than once in `values`, listed once. */
const duplicates = (values: readonly unknown[]): string[] => {
  const seen = new Set<string>();
  const repeated = new Set<string>();
  for (const value of values) {
    if (typeof value !== "string") {
      continue;
    }
    if (seen.has(value)) {
      repeated.add(value);
    }
    seen.add(value);
  }
  return [...repeated];
};

/**
 * Enforces the `question` block's uniqueness rules, which JSON Schema can't
 * express: question text and headers are unique within a block, and option
 * labels are unique within a question. Slack keys the submitted answers by
 * question text, so a repeated question would lose an answer.
 *
 * Malformed entries are skipped, since the schema reports those.
 *
 * @param blocks - array of Block Kit blocks
 * @returns array of error messages (empty when nothing is repeated)
 */
export function checkQuestionUniqueness(blocks: readonly { type?: string }[]): string[] {
  const errors: string[] = [];

  blocks.forEach((block, i) => {
    const questions = block?.type === "question" ? (block as QuestionBlockLike).questions : undefined;
    if (!Array.isArray(questions)) {
      return;
    }
    const items = questions as readonly (QuestionLike | null | undefined)[];

    for (const key of ["question", "header"] as const) {
      for (const value of duplicates(items.map((item) => item?.[key]))) {
        errors.push(`blocks[${i}].questions has a duplicate ${key} '${value}' (each must be unique within the block)`);
      }
    }

    items.forEach((item, qi) => {
      if (!Array.isArray(item?.options)) {
        return;
      }
      const labels = (item.options as readonly ({ label?: unknown } | null | undefined)[]).map((o) => o?.label);
      for (const label of duplicates(labels)) {
        errors.push(
          `blocks[${i}].questions[${qi}].options has a duplicate label '${label}' (labels must be unique within a question)`,
        );
      }
    });
  });

  return errors;
}
