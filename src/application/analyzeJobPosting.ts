import { JobPostingAnalysisSchema } from "../domain/jobPosting.js";
import { buildJobAnalysisPrompt } from "../prompts/jobAnalysisPrompt.js";
import type { AnalyzeJobPostingPortSet, AnalyzeJobPostingResult } from "./ports.js";

export type AnalyzeJobPostingOptions = {
  jobFile?: string;
  jobUrl?: string;
  outFile?: string;
};

export async function analyzeJobPosting(
  ports: AnalyzeJobPostingPortSet,
  options: AnalyzeJobPostingOptions
): Promise<AnalyzeJobPostingResult> {
  if (!options.jobFile && !options.jobUrl) {
    throw new Error("Either --job-file or --job-url is required.");
  }

  const rawText = await ports.jobPostingReader.read({ file: options.jobFile, url: options.jobUrl });
  const prompt = buildJobAnalysisPrompt(rawText);
  const analysis = await ports.llmClient.completeJson(prompt, JobPostingAnalysisSchema);

  if (options.outFile) {
    await ports.documentWriter.writeJson(options.outFile, analysis);
  }

  return { rawText, analysis };
}
