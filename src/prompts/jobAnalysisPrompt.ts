import type { LlmJsonRequest } from "../application/ports.js";

export function buildJobAnalysisPrompt(jobPostingText: string): LlmJsonRequest {
  return {
    system:
      "You analyze job postings into structured JSON. Return only facts present in the posting. Do not add assumptions.",
    user: `Analyze this job posting and return JSON with title, company, keywords, requiredSkills, responsibilities, preferredQualifications, and risks.\n\n${jobPostingText}`
  };
}
