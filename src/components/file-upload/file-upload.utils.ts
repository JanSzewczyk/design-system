import { type FileState } from "./file-upload.types";

export function NOOP() {}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(value, max));
}

/**
 * Whether `child` is inside `parent`, also across shadow roots.
 */
export function contains(parent: Element, child: Element): boolean {
  if (parent.contains(child)) return true;

  let next: Node | null = child;
  while (next) {
    if (parent === next) return true;
    next = next.parentNode ?? (next instanceof ShadowRoot ? next.host : null);
  }
  return false;
}

export function formatBytes(bytes: number) {
  if (bytes === 0) return "0 B";
  const sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / 1024 ** i).toFixed(i ? 1 : 0)} ${sizes[i]}`;
}

export function getFileStates(
  files: Array<File>,
  previousFiles: Map<File, FileState>,
  urlCache: WeakMap<File, string>
) {
  const nextFiles = new Map<File, FileState>();
  for (const file of files) {
    nextFiles.set(file, previousFiles.get(file) ?? { file, progress: 0, status: "idle" });
  }

  for (const file of previousFiles.keys()) {
    if (nextFiles.has(file)) continue;
    const cachedUrl = urlCache.get(file);
    if (cachedUrl) {
      URL.revokeObjectURL(cachedUrl);
      urlCache.delete(file);
    }
  }

  return nextFiles;
}

export function setInputFiles(input: HTMLInputElement, files: Array<File>) {
  const dataTransfer = new DataTransfer();
  for (const file of files) {
    dataTransfer.items.add(file);
  }

  input.files = dataTransfer.files;
  input.dispatchEvent(new Event("change", { bubbles: true }));
}
