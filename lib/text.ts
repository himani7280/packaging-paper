/** Splits a short label into two balanced lines (by words, or at the hyphen for one-word labels). */
export const twoLines = (label: string): string[] => {
  const words = label.split(/\s+/).filter(Boolean);
  if (words.length === 1) {
    const [head, ...tail] = label.split("-");
    return tail.length ? [head, tail.join("-")] : [label, "\u00A0"];
  }
  const half = Math.ceil(words.length / 2);
  return [words.slice(0, half).join(" "), words.slice(half).join(" ")];
};
