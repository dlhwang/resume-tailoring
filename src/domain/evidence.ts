import type { ResumeSource } from "./resume.js";

export type EvidenceItem = {
  id: string;
  sourceId: string;
  sourcePath?: string;
  type: ResumeSource["type"];
  company?: string;
  role?: string;
  period?: string;
  tags: string[];
  text: string;
};

export type ScoredEvidence = EvidenceItem & {
  score: number;
  matchedTerms: string[];
};

export function buildEvidenceIndex(sources: ResumeSource[]): EvidenceItem[] {
  return sources.flatMap((source) => {
    const bullets = source.content
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.startsWith("- "))
      .map((line) => line.replace(/^-+\s*/, "").trim())
      .filter(Boolean);

    const chunks = bullets.length > 0 ? bullets : [source.content];

    return chunks.map((text, index) => ({
      id: `${source.id}#${index + 1}`,
      sourceId: source.id,
      sourcePath: source.path,
      type: source.type,
      company: source.company,
      role: source.role,
      period: source.period,
      tags: source.tags,
      text
    }));
  });
}

export function scoreEvidence(evidence: EvidenceItem, keywords: string[]): ScoredEvidence {
  const haystack = [
    evidence.text,
    evidence.company,
    evidence.role,
    evidence.period,
    evidence.tags.join(" ")
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  const matchedTerms = unique(
    keywords
      .map((keyword) => keyword.trim().toLowerCase())
      .filter((keyword) => keyword.length >= 2)
      .filter((keyword) => haystack.includes(keyword))
  );

  const tagMatches = evidence.tags.filter((tag) => matchedTerms.includes(tag.toLowerCase())).length;
  const score = matchedTerms.length + tagMatches * 2;

  return {
    ...evidence,
    score,
    matchedTerms
  };
}

export function selectEvidence(evidence: EvidenceItem[], keywords: string[], limit = 20): ScoredEvidence[] {
  return evidence
    .map((item) => scoreEvidence(item, keywords))
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id))
    .filter((item) => item.score > 0)
    .slice(0, limit);
}

function unique(values: string[]): string[] {
  return [...new Set(values)];
}
