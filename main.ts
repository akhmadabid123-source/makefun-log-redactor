// Log secret redactor: three regex passes in the brief's exact order
// (keys, then emails, then cards), whole text, g flag. One read, one write.
import {readFileSync, writeFileSync} from "node:fs";
const id = (process.argv[2] ?? "").replace(/\.in$/, "");
const text = readFileSync(`/input/${id}.in`, "utf8");
const out = text
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]")
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]")
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, "[CARD]");
writeFileSync(`/output/${id}.out`, out);
