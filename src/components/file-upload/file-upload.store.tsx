import * as React from "react";

import { ROOT_NAME } from "./file-upload.constants";
import { type FileState } from "./file-upload.types";
import { getFileStates, NOOP } from "./file-upload.utils";

/**
 * Minimal port of `ReactStore` / `useStore` from `@base-ui/utils/store`: immutable state, a mutable
 * `context` for callbacks, and selector subscriptions through `useSyncExternalStore`.
 */
class ReactStore<State extends object, Context extends object> {
  state: State;
  context: Context;
  private listeners = new Set<() => void>();
  private updateTick = 0;

  constructor(state: State, context: Context) {
    this.state = state;
    this.context = context;
  }

  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  };

  getSnapshot = () => this.state;

  setState(newState: State) {
    if (this.state === newState) return;
    this.state = newState;
    this.updateTick += 1;
    const currentTick = this.updateTick;
    for (const listener of this.listeners) {
      // A recursive `setState()` call has already notified every listener.
      if (currentTick !== this.updateTick) return;
      listener();
    }
  }

  update(changes: Partial<State>) {
    for (const key in changes) {
      if (!Object.is(this.state[key], changes[key])) {
        this.setState({ ...this.state, ...changes });
        return;
      }
    }
  }

  set<K extends keyof State>(key: K, value: State[K]) {
    if (!Object.is(this.state[key], value)) {
      this.setState({ ...this.state, [key]: value });
    }
  }
}

function useStore<State extends object, Value, Args extends Array<unknown>>(
  store: ReactStore<State, object>,
  selector: (state: State, ...args: Args) => Value,
  ...args: Args
): Value {
  function getSnapshot() {
    return selector(store.getSnapshot(), ...args);
  }
  return React.useSyncExternalStore(store.subscribe, getSnapshot, getSnapshot);
}

export type FileUploadStoreState = {
  files: Map<File, FileState>;
  dragOver: boolean;
  invalid: boolean;
};

interface FileUploadStoreContext {
  isValueControlled: boolean;
  onValueChange(files: Array<File>): void;
}

export const selectors = {
  dragOver: (state: FileUploadStoreState) => state.dragOver,
  fileCount: (state: FileUploadStoreState) => state.files.size,
  fileIndex: (state: FileUploadStoreState, file: File) => Array.from(state.files.keys()).indexOf(file) + 1,
  fileState: (state: FileUploadStoreState, file: File) => state.files.get(file),
  invalid: (state: FileUploadStoreState) => state.invalid
};

type FileUploadStore = ReturnType<typeof createFileUploadStore>;

export function createFileUploadStore(state: FileUploadStoreState, urlCache: WeakMap<File, string>) {
  const store = new ReactStore<FileUploadStoreState, FileUploadStoreContext>(state, {
    isValueControlled: false,
    onValueChange: NOOP
  });

  function setContext(context: Partial<FileUploadStoreContext>) {
    Object.assign(store.context, context);
  }

  function setFiles(files: Array<File>) {
    store.set("files", getFileStates(files, store.state.files, urlCache));
  }

  function commitFiles(files: Array<File>) {
    store.context.onValueChange(files);
    if (!store.context.isValueControlled) setFiles(files);
  }

  function updateFileState(file: File, changes: Partial<FileState>) {
    const fileState = store.state.files.get(file);
    if (!fileState) return;

    const files = new Map(store.state.files);
    files.set(file, { ...fileState, ...changes });
    store.set("files", files);
  }

  return Object.assign(store, {
    commitFiles,
    setContext,
    setFiles,
    updateFileState
  });
}

export const StoreContext = React.createContext<FileUploadStore | null>(null);

export function useStoreContext(consumerName: string) {
  const context = React.useContext(StoreContext);
  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${ROOT_NAME}\``);
  }
  return context;
}

const selectionCache = new WeakMap<
  (state: FileUploadStoreState) => unknown,
  WeakMap<FileUploadStoreState, { value: unknown }>
>();

function selectCached<T>(state: FileUploadStoreState, selector: (state: FileUploadStoreState) => T) {
  let cache = selectionCache.get(selector);
  if (!cache) {
    cache = new WeakMap();
    selectionCache.set(selector, cache);
  }

  const cached = cache.get(state);
  if (cached) return cached.value as T;

  const value = selector(state);
  cache.set(state, { value });
  return value;
}

/**
 * Subscribes to the state (`files`, `dragOver` and `invalid`) of the closest `FileUpload`.
 */
export function useFileUpload<T>(selector: (state: FileUploadStoreState) => T): T {
  const store = useStoreContext("useFileUpload");
  return useStore(store, selectCached<T>, selector);
}

/**
 * @deprecated Use `useFileUpload`.
 */
export function useFileUploadStore<T>(selector: (state: FileUploadStoreState) => T): T {
  return useFileUpload(selector);
}

export { useStore };
