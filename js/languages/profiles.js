// Punctuation profiles describe characters that may be misplaced at line starts.
// They are intentionally conservative: quotation marks and brackets are excluded.
export const profiles = {
  ar: { label: "Arabic", punctuation: "،؛,.؟!" },
  fa: { label: "Persian", punctuation: "،؛,.؟!؟" },
  he: { label: "Hebrew", punctuation: ",.;:?!׳״" },
  en: { label: "English", punctuation: ",.;:!?…" },
  fr: { label: "French", punctuation: ",;:!?." },
  es: { label: "Spanish", punctuation: ",;:.!?¿¡" },
  custom: { label: "Custom / mixed", punctuation: "،؛,.؟!…¿¡" }
};
