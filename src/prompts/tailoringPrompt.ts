import type { LlmJsonRequest } from "../application/ports.js";
import type { ScoredEvidence } from "../domain/evidence.js";
import type { JobPostingAnalysis } from "../domain/jobPosting.js";

export type TailoringPromptInput = {
  jobPostingText: string;
  analysis: JobPostingAnalysis;
  evidence: ScoredEvidence[];
};

export function buildTailoringPrompt(input: TailoringPromptInput): LlmJsonRequest {
  return {
    system:
      "You write resume materials using only supplied evidence. Never invent companies, numbers, skills, titles, dates, or achievements. If evidence is insufficient, say so plainly.",
    user: `Create JSON with resume, coverLetter, careerDescription, and fitReport markdown strings.

Job analysis:
${JSON.stringify(input.analysis, null, 2)}

Selected evidence:
${JSON.stringify(input.evidence, null, 2)}

Original job posting:
${input.jobPostingText}`
  };
}
