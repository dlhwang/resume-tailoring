import "dotenv/config";
import { FsDocumentWriter } from "../infrastructure/fsDocumentWriter.js";
import { FsResumeSourceRepository } from "../infrastructure/fsResumeSourceRepository.js";
import { CompositeJobPostingReader } from "../infrastructure/jobPostingReaders.js";
import { OpenAiLlmClient } from "../infrastructure/openAiLlmClient.js";

export function createRuntimePorts() {
  return {
    documentWriter: new FsDocumentWriter(),
    resumeSourceRepository: new FsResumeSourceRepository(),
    jobPostingReader: new CompositeJobPostingReader(),
    llmClient: new OpenAiLlmClient()
  };
}

export function createNoLlmPorts() {
  return {
    documentWriter: new FsDocumentWriter(),
    resumeSourceRepository: new FsResumeSourceRepository(),
    jobPostingReader: new CompositeJobPostingReader()
  };
}
