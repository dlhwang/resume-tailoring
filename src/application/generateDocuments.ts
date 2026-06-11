import { buildEvidenceIndex, selectEvidence } from "../domain/evidence.js";
import { GeneratedDocumentsSchema } from "../domain/generatedDocument.js";
import { keywordsFromAnalysis } from "../domain/jobPosting.js";
import { buildTailoringPrompt } from "../prompts/tailoringPrompt.js";
import type { GenerateDocumentsPortSet } from "./ports.js";
import { analyzeJobPosting } from "./analyzeJobPosting.js";

export type GenerateDocumentsOptions = {
  jobFile?: string;
  jobUrl?: string;
  resumeDir: string;
  outDir: string;
};

export async function generateDocuments(ports: GenerateDocumentsPortSet, options: GenerateDocumentsOptions) {
  if (!options.jobFile && !options.jobUrl) {
    throw new Error("Either --job-file or --job-url is required.");
  }

  const sources = await ports.resumeSourceRepository.list(options.resumeDir);
  const evidenceIndex = buildEvidenceIndex(sources);
  const { rawText, analysis } = await analyzeJobPosting(ports, {
    jobFile: options.jobFile,
    jobUrl: options.jobUrl
  });
  const selectedEvidence = selectEvidence(evidenceIndex, keywordsFromAnalysis(analysis));

  const prompt = buildTailoringPrompt({
    jobPostingText: rawText,
    analysis,
    evidence: selectedEvidence
  });
  const documents = await ports.llmClient.completeJson(prompt, GeneratedDocumentsSchema);

  const tailoringPlan = {
    job: analysis,
    sourceCount: sources.length,
    evidenceCount: evidenceIndex.length,
    selectedEvidenceCount: selectedEvidence.length,
    selectedEvidenceIds: selectedEvidence.map((item) => item.id)
  };

  await ports.documentWriter.ensureDir(options.outDir);
  await ports.documentWriter.writeText(`${options.outDir}/resume.md`, documents.resume);
  await ports.documentWriter.writeText(`${options.outDir}/cover-letter.md`, documents.coverLetter);
  await ports.documentWriter.writeText(`${options.outDir}/career-description.md`, documents.careerDescription);
  await ports.documentWriter.writeText(`${options.outDir}/fit-report.md`, documents.fitReport);
  await ports.documentWriter.writeJson(`${options.outDir}/tailoring-plan.json`, tailoringPlan);
  await ports.documentWriter.writeJson(`${options.outDir}/selected-evidence.json`, selectedEvidence);

  return {
    documents,
    tailoringPlan,
    selectedEvidence
  };
}
