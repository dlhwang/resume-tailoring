import { mkdir, writeFile, access } from "node:fs/promises";
import { dirname } from "node:path";

export class FsDocumentWriter {
  async ensureDir(path: string): Promise<void> {
    await mkdir(path, { recursive: true });
  }

  async writeText(path: string, content: string): Promise<void> {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, content, "utf8");
  }

  async writeJson(path: string, content: unknown): Promise<void> {
    await this.writeText(path, `${JSON.stringify(content, null, 2)}\n`);
  }

  async exists(path: string): Promise<boolean> {
    try {
      await access(path);
      return true;
    } catch {
      return false;
    }
  }
}
