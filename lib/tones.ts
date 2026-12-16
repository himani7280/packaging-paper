const tones: Record<string, string> = { sky: "tone-sky", peach: "tone-peach", mint: "tone-mint", butter: "tone-butter", lilac: "tone-lilac", rose: "tone-rose", kraft: "tone-kraft" };
export const toneClass = (t: string) => tones[t] ?? "tone-kraft";
