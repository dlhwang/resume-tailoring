#!/usr/bin/env node
import { Command } from "commander";
import { analyzeJobPosting } from "../application/analyzeJobPosting.js";
import { generateDocuments } from "../application/generateDocuments.js";
import { initProject } from "../application/initProject.js";
import { validateDocument } from "../application/validateDocument.js";
import { FsDocumentWriter } from "../infrastructure/fsDocumentWriter.js";
import { readEvidenceFile, readTextFile } from "../infrastructure/readJsonFile.js";
import { createRuntimePorts } from "../shared/createPorts.js";

const program = new Command();

program
  .name("evidence-resume")
  .description("Evidence-based Resume Tailoring CLI")
  .version("0.1.0");

program
  .command("init")
  .description("Create resume-sources, job-postings, outputs, sample files, and .env.example")
  .option("--root <path>", "target project root", ".")
  .action(async (options: { root: string }) => {
    await initProject(new FsDocumentWriter(), options.root);
    console.log(`Initialized evidence-resume workspace at ${options.root}`);
  });

program
  .command("analyze")
  .description("Analyze a job posting into structured JSON")
  .option("--job-file <path>", "job posting markdown or text file")
  .option("--job-url <url>", "job posting URL")
  .option("--out-file <path>", "analysis output path", "outputs/analysis.json")
  .action(async (options: { jobFile?: string; jobUrl?: string; outFile: string }) => {
    const ports = createRuntimePorts();
    await analyzeJobPosting(ports, options);
    console.log(`Wrote ${options.outFile}`);
  });

program
  .command("generate")
  .description("Generate tailored resume documents from local evidence")
  .option("--job-file <path>", "job posting markdown or text file")
  .option("--job-url <url>", "job posting URL")
  .option("--resume-dir <path>", "resume source directory", "resume-sources")
  .option("--out-dir <path>", "output directory", "outputs/latest")
  .action(
    async (options: { jobFile?: string; jobUrl?: string; resumeDir: string; outDir: string }) => {
      const ports = createRuntimePorts();
      await generateDocuments(ports, options);
      console.log(`Wrote tailored documents to ${options.outDir}`);
    }
  );

program
  .command("validate")
  .description("Validate that a generated document is grounded in selected evidence")
  .requiredOption("--document <path>", "generated markdown document")
  .requiredOption("--evidence <path>", "selected-evidence.json path")
  .action(async (options: { document: string; evidence: string }) => {
    const [document, evidence] = await Promise.all([
      readTextFile(options.document),
      readEvidenceFile(options.evidence)
    ]);
    const result = validateDocument(document, evidence);
    console.log(JSON.stringify(result, null, 2));
    if (!result.valid) {
      process.exitCode = 1;
    }
  });

program.parseAsync().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
