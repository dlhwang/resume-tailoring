import { z } from "zod";
import type { EvidenceItem } from "./evidence.js";

export const GeneratedDocumentsSchema = z.object({
  resume: z.string().min(1),
  coverLetter: z.string().min(1),
  careerDescription: z.string().min(1),
  fitReport: z.string().min(1)
});

export type GeneratedDocuments = z.infer<typeof GeneratedDocumentsSchema>;

export type ValidationIssue = {
  kind: "company" | "technology" | "number";
  value: string;
  message: string;
};

export type ValidationResult = {
  valid: boolean;
  issues: ValidationIssue[];
};

const commonWords = new Set([
  "I",
  "The",
  "A",
  "An",
  "And",
  "Or",
  "In",
  "On",
  "For",
  "With",
  "Resume",
  "Cover",
  "Letter"
]);

export function validateGeneratedDocument(document: string, evidence: EvidenceItem[]): ValidationResult {
  const evidenceText = evidenceToText(evidence);
  const allowedCompanies = new Set(evidence.map((item) => item.company).filter(Boolean));
  const allowedTags = new Set(evidence.flatMap((item) => item.tags.map((tag) => tag.toLowerCase())));
  const issues: ValidationIssue[] = [];

  for (const company of extractCapitalizedTerms(document)) {
    if (!commonWords.has(company) && !allowedCompanies.has(company) && !evidenceText.includes(company.toLowerCase())) {
      issues.push({
        kind: "company",
        value: company,
        message: `Potential unsupported company or proper noun: ${company}`
      });
    }
  }

  for (const tagLike of extractTechnologyTerms(document)) {
    if (!allowedTags.has(tagLike.toLowerCase()) && !evidenceText.includes(tagLike.toLowerCase())) {
      issues.push({
        kind: "technology",
        value: tagLike,
        message: `Unsupported technology or skill claim: ${tagLike}`
      });
    }
  }

  for (const numericClaim of extractNumbers(document)) {
    if (!evidenceText.includes(numericClaim.toLowerCase())) {
      issues.push({
        kind: "number",
        value: numericClaim,
        message: `Unsupported numeric claim: ${numericClaim}`
      });
    }
  }

  return {
    valid: issues.length === 0,
    issues
  };
}

function evidenceToText(evidence: EvidenceItem[]): string {
  return evidence
    .map((item) => [item.company, item.role, item.period, item.tags.join(" "), item.text].filter(Boolean).join(" "))
    .join("\n")
    .toLowerCase();
}

function extractCapitalizedTerms(document: string): string[] {
  const matches = document.match(/\b[A-Z][A-Za-z0-9&.+-]{2,}(?:\s+[A-Z][A-Za-z0-9&.+-]{2,})?\b/g) ?? [];
  return [...new Set(matches)];
}

function extractTechnologyTerms(document: string): string[] {
  const knownTechnologies = [
    "AWS",
    "GCP",
    "Azure",
    "Kubernetes",
    "Docker",
    "React",
    "Spring",
    "Java",
    "TypeScript",
    "JavaScript",
    "SQL",
    "Redis",
    "Kafka"
  ];

  return knownTechnologies.filter((technology) =>
    new RegExp(`\\b${escapeRegExp(technology)}\\b`, "i").test(document)
  );
}

function extractNumbers(document: string): string[] {
  const matches = document.match(/\b(?:약\s*)?\d[\d,]*(?:\.\d+)?\s*(?:건|명|년|개월|%|퍼센트|배|회)?/g) ?? [];
  return [...new Set(matches.map((match) => match.trim()))];
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
