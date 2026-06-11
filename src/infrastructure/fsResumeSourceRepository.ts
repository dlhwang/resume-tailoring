import { readFile } from "node:fs/promises";
import fg from "fast-glob";
import { parseResumeMarkdown, type ResumeSource } from "../domain/resume.js";
import type { ResumeSourceRepository } from "../application/ports.js";

export class FsResumeSourceRepository implements ResumeSourceRepository {
  async list(dir: string): Promise<ResumeSource[]> {
    const files = await fg("**/*.md", {
      cwd: dir,
      absolute: true,
      onlyFiles: true
    });

    const sources = await Promise.all(
      files.map(async (file) => parseResumeMarkdown(await readFile(file, "utf8"), file))
    );

    return sources.sort((a, b) => a.id.localeCompare(b.id));
  }
}
