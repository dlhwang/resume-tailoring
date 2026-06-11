import type { z } from "zod";
import type { JobPostingAnalysis } from "../domain/jobPosting.js";
import type { ResumeSource } from "../domain/resume.js";

export type LlmJsonRequest = {
  system: string;
  user: string;
};

export interface LlmClient {
  completeJson<TSchema extends z.ZodTypeAny>(
    request: LlmJsonRequest,
    schema: TSchema
  ): Promise<z.output<TSchema>>;
}

export interface ResumeSourceRepository {
  list(dir: string): Promise<ResumeSource[]>;
}

export interface JobPostingReader {
  read(input: { file?: string; url?: string }): Promise<string>;
}

export interface DocumentWriter {
  ensureDir(path: string): Promise<void>;
  writeText(path: string, content: string): Promise<void>;
  writeJson(path: string, content: unknown): Promise<void>;
  exists(path: string): Promise<boolean>;
}

export type AnalyzeJobPostingPortSet = {
  jobPostingReader: JobPostingReader;
  llmClient: LlmClient;
  documentWriter: DocumentWriter;
};

export type GenerateDocumentsPortSet = AnalyzeJobPostingPortSet & {
  resumeSourceRepository: ResumeSourceRepository;
};

export type AnalyzeJobPostingResult = {
  rawText: string;
  analysis: JobPostingAnalysis;
};
