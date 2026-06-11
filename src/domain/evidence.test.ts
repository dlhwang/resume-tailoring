import { describe, expect, it } from "vitest";
import { buildEvidenceIndex, scoreEvidence, selectEvidence } from "./evidence.js";
import type { ResumeSource } from "./resume.js";

const sources: ResumeSource[] = [
  {
    id: "exp-wefun-devops",
    type: "experience",
    company: "Wefun",
    role: "DevOps Unit Lead",
    period: "2022-10 ~ 2024-10",
    tags: ["spring", "aws", "operations"],
    content: `# Wefun
- Spring 기반 서비스 운영을 담당했다.
- AWS 배포 자동화를 개선했다.`
  }
];

describe("buildEvidenceIndex", () => {
  it("builds evidence items from markdown bullets", () => {
    const index = buildEvidenceIndex(sources);

    expect(index).toHaveLength(2);
    expect(index[0]).toMatchObject({
      id: "exp-wefun-devops#1",
      company: "Wefun",
      text: "Spring 기반 서비스 운영을 담당했다."
    });
  });
});

describe("scoreEvidence", () => {
  it("scores evidence by matching keywords and tags", () => {
    const item = buildEvidenceIndex(sources)[1];
    const scored = scoreEvidence(item, ["AWS", "automation", "spring"]);

    expect(scored.score).toBeGreaterThan(0);
    expect(scored.matchedTerms).toContain("aws");
  });

  it("selects only matching evidence in descending score order", () => {
    const selected = selectEvidence(buildEvidenceIndex(sources), ["배포"]);

    expect(selected).toHaveLength(1);
    expect(selected[0].text).toContain("AWS");
  });
});
