import { readFile } from "node:fs/promises";
import { z } from "zod";
import type { EvidenceItem } from "../domain/evidence.js";

const EvidenceItemSchema = z.object({
  id: z.string(),
  sourceId: z.string(),
  sourcePath: z.string().optional(),
  type: z.enum(["experience", "project", "skill", "education", "certification", "summary", "other"]),
  company: z.string().optional(),
  role: z.string().optional(),
  period: z.string().optional(),
  tags: z.array(z.string()),
  text: z.string()
});

export const EvidenceFileSchema = z.array(
  EvidenceItemSchema.extend({
    score: z.number().optional(),
    matchedTerms: z.array(z.string()).optional()
  })
);

export async function readEvidenceFile(path: string): Promise<EvidenceItem[]> {
  const parsed = JSON.parse(await readFile(path, "utf8"));
  return EvidenceFileSchema.parse(parsed);
}

export async function readTextFile(path: string): Promise<string> {
  return readFile(path, "utf8");
}
