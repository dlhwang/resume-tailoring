import { validateGeneratedDocument } from "../domain/generatedDocument.js";
import type { EvidenceItem } from "../domain/evidence.js";

export function validateDocument(document: string, evidence: EvidenceItem[]) {
  return validateGeneratedDocument(document, evidence);
}
