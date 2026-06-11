import { describe, expect, it } from "vitest";
import { validateGeneratedDocument } from "./generatedDocument.js";
import type { EvidenceItem } from "./evidence.js";

const evidence: EvidenceItem[] = [
  {
    id: "exp-wefun-devops#1",
    sourceId: "exp-wefun-devops",
    type: "experience",
    company: "Wefun",
    role: "DevOps Unit Lead",
    period: "2022-10 ~ 2024-10",
    tags: ["spring", "aws", "operations"],
    text: "약 2년간 전체 4,200건의 운영 티켓 중 약 1,500건을 직접 처리했다."
  }
];

describe("validateGeneratedDocument", () => {
  it("accepts claims grounded in evidence", () => {
    const result = validateGeneratedDocument(
      "Wefun에서 AWS 운영을 담당했고 약 1,500건을 직접 처리했다.",
      evidence
    );

    expect(result.valid).toBe(true);
  });

  it("flags unsupported company, technology, and number claims", () => {
    const result = validateGeneratedDocument(
      "Acme에서 Kubernetes를 운영했고 9,999건을 처리했다.",
      evidence
    );

    expect(result.valid).toBe(false);
    expect(result.issues.map((issue) => issue.kind)).toEqual(
      expect.arrayContaining(["company", "technology", "number"])
    );
  });
});
