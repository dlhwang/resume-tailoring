import { describe, expect, it } from "vitest";
import { z } from "zod";
import { generateDocuments } from "./generateDocuments.js";
import type {
  DocumentWriter,
  GenerateDocumentsPortSet,
  JobPostingReader,
  LlmClient,
  LlmJsonRequest,
  ResumeSourceRepository
} from "./ports.js";
import type { ResumeSource } from "../domain/resume.js";

class FakeLlmClient implements LlmClient {
  async completeJson<TSchema extends z.ZodTypeAny>(
    request: LlmJsonRequest,
    schema: TSchema
  ): Promise<z.output<TSchema>> {
    if (request.user.includes("Analyze this job posting")) {
      return schema.parse({
        title: "Backend Platform Engineer",
        company: "Example",
        keywords: ["spring", "aws", "operations"],
        requiredSkills: ["Spring", "AWS"],
        responsibilities: ["operations automation"],
        preferredQualifications: [],
        risks: []
      });
    }

    return schema.parse({
      resume: "# Resume\n\nWefun에서 Spring과 AWS 운영을 담당했다.",
      coverLetter: "# Cover Letter\n\nWefun 경험을 바탕으로 지원한다.",
      careerDescription: "# Career Description\n\n약 1,500건의 운영 티켓을 직접 처리했다.",
      fitReport: "# Fit Report\n\nSpring, AWS, operations evidence가 있다."
    });
  }
}

class FakeResumeRepository implements ResumeSourceRepository {
  async list(): Promise<ResumeSource[]> {
    return [
      {
        id: "exp-wefun-devops",
        type: "experience",
        company: "Wefun",
        role: "DevOps Unit Lead",
        period: "2022-10 ~ 2024-10",
        tags: ["spring", "aws", "operations"],
        content: `# Wefun
- Spring 기반 서비스 운영을 담당했다.
- AWS 배포 자동화를 개선했다.
- 약 2년간 전체 4,200건의 운영 티켓 중 약 1,500건을 직접 처리했다.`
      }
    ];
  }
}

class FakeJobPostingReader implements JobPostingReader {
  async read(): Promise<string> {
    return "We need Spring, AWS, and operations automation.";
  }
}

class MemoryDocumentWriter implements DocumentWriter {
  files = new Map<string, string>();

  async ensureDir(): Promise<void> {
    return;
  }

  async writeText(path: string, content: string): Promise<void> {
    this.files.set(path, content);
  }

  async writeJson(path: string, content: unknown): Promise<void> {
    this.files.set(path, JSON.stringify(content, null, 2));
  }

  async exists(): Promise<boolean> {
    return false;
  }
}

describe("generateDocuments", () => {
  it("runs the core flow with a fake LLM and writes expected outputs", async () => {
    const writer = new MemoryDocumentWriter();
    const ports: GenerateDocumentsPortSet = {
      llmClient: new FakeLlmClient(),
      resumeSourceRepository: new FakeResumeRepository(),
      jobPostingReader: new FakeJobPostingReader(),
      documentWriter: writer
    };

    const result = await generateDocuments(ports, {
      jobFile: "job.md",
      resumeDir: "resume-sources",
      outDir: "outputs/latest"
    });

    expect(result.selectedEvidence.length).toBeGreaterThan(0);
    expect(writer.files.get("outputs/latest/resume.md")).toContain("Wefun");
    expect(writer.files.has("outputs/latest/tailoring-plan.json")).toBe(true);
    expect(writer.files.has("outputs/latest/selected-evidence.json")).toBe(true);
  });
});
