import { createFileUploadStore } from "./file-upload.store";
import { getFileStates } from "./file-upload.utils";

const file = new File(["content"], "report.txt", { type: "text/plain" });

function createStore(files: Array<File>, isValueControlled: boolean) {
  const onValueChange = vi.fn();
  const urlCache = new WeakMap<File, string>();
  const store = createFileUploadStore(
    { dragOver: false, files: getFileStates(files, new Map(), urlCache), invalid: false },
    urlCache
  );
  store.setContext({ isValueControlled, onValueChange });
  return { onValueChange, store };
}

describe("commitFiles", () => {
  test("only asks the parent when the value is controlled", () => {
    const { onValueChange, store } = createStore([file], true);
    store.commitFiles([]);
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith([]);
    expect([...store.state.files.keys()]).toEqual([file]);
  });

  test("updates the files itself when uncontrolled", () => {
    const { onValueChange, store } = createStore([file], false);
    store.commitFiles([]);
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith([]);
    expect(store.state.files.size).toBe(0);
  });
});

describe("updateFileState", () => {
  test("replaces the state instead of changing it in place", () => {
    const { store } = createStore([file], false);
    const before = store.state;
    store.updateFileState(file, { progress: 50, status: "uploading" });
    expect(before.files.get(file)?.progress).toBe(0);
    expect(store.state.files.get(file)).toEqual({ file, progress: 50, status: "uploading" });
  });

  test("ignores a file that was removed during its upload", () => {
    const { store } = createStore([], false);
    store.updateFileState(file, { progress: 50 });
    expect(store.state.files.size).toBe(0);
  });
});
