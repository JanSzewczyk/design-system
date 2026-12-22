import { type FileState } from "./file-upload.types";
import { clamp, contains, formatBytes, getFileStates } from "./file-upload.utils";

function createFile(name: string) {
  return new File(["content"], name, { type: "text/plain" });
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("formatBytes", () => {
  test.each([
    [0, "0 B"],
    [512, "512 B"],
    [1536, "1.5 KB"],
    [5 * 1024 ** 2, "5.0 MB"]
  ])("formats %i as %s", (bytes, expected) => {
    expect(formatBytes(bytes)).toBe(expected);
  });
});

describe("clamp", () => {
  test.each([
    [-5, 0],
    [40, 40],
    [140, 100]
  ])("keeps %i between 0 and 100", (value, expected) => {
    expect(clamp(value, 0, 100)).toBe(expected);
  });
});

describe("contains", () => {
  test("finds a child inside a shadow root", () => {
    const host = document.createElement("div");
    const child = document.createElement("span");
    host.attachShadow({ mode: "open" }).append(child);
    expect(contains(host, child)).toBe(true);
  });

  test("returns false for an element elsewhere", () => {
    expect(contains(document.createElement("div"), document.createElement("span"))).toBe(false);
  });
});

describe("getFileStates", () => {
  test("keeps the state of files that stay and starts new ones as idle", () => {
    const kept = createFile("kept.txt");
    const added = createFile("added.txt");
    const keptState: FileState = { file: kept, progress: 100, status: "success" };

    const states = getFileStates([kept, added], new Map([[kept, keptState]]), new WeakMap());

    expect(states.get(kept)).toBe(keptState);
    expect(states.get(added)).toEqual({ file: added, progress: 0, status: "idle" });
  });

  test("revokes the preview URL of a file that is gone", () => {
    const revoke = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    const removed = createFile("removed.txt");
    const urlCache = new WeakMap([[removed, "blob:removed"]]);

    getFileStates([], new Map([[removed, { file: removed, progress: 0, status: "idle" }]]), urlCache);

    expect(revoke).toHaveBeenCalledExactlyOnceWith("blob:removed");
    expect(urlCache.has(removed)).toBe(false);
  });
});
