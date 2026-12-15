import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, open, realpath, rename, rm } from "node:fs/promises";
import * as path from "node:path";

export type LocalPublishFile = {
  path: string;
  content: string | Uint8Array;
};

/** Local publishing is available only to a development server, never a hosted deployment. */
export function isLocalPublishMode() {
  return process.env.NODE_ENV === "development" && process.env.VERCEL !== "1";
}

/** Atomically replace a set of fixed, application-owned files under the checkout root. */
export async function writeLocalPublishFiles(root: string, files: LocalPublishFile[]) {
  const checkout = await realpath(root);
  const prepared: { target: string; temporary: string }[] = [];

  try {
    for (const file of files) {
      if (path.isAbsolute(file.path) || path.win32.isAbsolute(file.path) || file.path.split(/[\\/]/).some((part) => !part || part === "." || part === "..")) {
        throw new Error("Invalid local publish path.");
      }
      const target = path.resolve(checkout, file.path);
      if (!target.startsWith(checkout + path.sep)) throw new Error("Invalid local publish path.");
      const directory = path.dirname(target);
      await mkdir(directory, { recursive: true });
      const realDirectory = await realpath(directory);
      if (!realDirectory.startsWith(checkout + path.sep)) throw new Error("Invalid local publish path.");
      const temporary = path.join(directory, `.codex-publish-${randomUUID()}.tmp`);
      const handle = await open(temporary, "wx", 0o600);
      try {
        await handle.writeFile(file.content);
        await handle.sync();
      } finally {
        await handle.close();
      }
      prepared.push({ target, temporary });
    }

    for (const file of prepared) await rename(file.temporary, file.target);
  } catch (error) {
    await Promise.all(prepared.map(({ temporary }) => rm(temporary, { force: true }).catch(() => undefined)));
    throw error;
  }
}
