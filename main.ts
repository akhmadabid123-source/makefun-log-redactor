// Log secret redactor. Three masking passes over the whole text, in the
// brief's order: API keys first, then email addresses, then card numbers,
// so an earlier mask can never be re-matched by a later pattern.
import { readFileSync, writeFileSync } from "node:fs";

const MASKS: Array<[RegExp, string]> = [
  [/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]"],
  [/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]"],
  [/\b(?:\d{4}[- ]?){3}\d{4}\b/g, "[CARD]"],
];

function redact(text: string): string {
  let out = text;
  for (const [pattern, label] of MASKS) {
    out = out.replace(pattern, label);
  }
  return out;
}

// the job id arrives with or without its .in suffix
const id = (process.argv[2] ?? "").replace(/\.in$/, "");
const raw = readFileSync(`/input/${id}.in`, "utf8");
writeFileSync(`/output/${id}.out`, redact(raw));
