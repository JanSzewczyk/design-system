import fs from "fs/promises";
import path from "path";

export async function updateFilesWithText(filePaths, text) {
  for (const filePath of filePaths) {
    try {
      const content = await fs.readFile(filePath, "utf8");
      const updatedContent = text + content;
      await fs.writeFile(filePath, updatedContent, "utf8");
      console.log(`Updated: ${filePath}`);
    } catch (err) {
      console.error(`Error updating ${filePath}:`, err);
    }
  }
}

// Collect every component entry file (barrel + per-component `index.js`/`index.cjs`).
// The sources carry no "use client" directive, so it is added to each client boundary after
// bundling: one per component, not just the barrel.
export async function collectComponentEntries(dir: string): Promise<Array<string>> {
  const result: Array<string> = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      result.push(...(await collectComponentEntries(fullPath)));
    } else if (/^index\.(js|cjs)$/.test(entry.name)) {
      result.push(fullPath);
    }
  }
  return result;
}

const componentEntries = await collectComponentEntries("dist/components");
await updateFilesWithText(componentEntries, '"use client";\n\n');

console.log("Post-build complete");
