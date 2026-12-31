import * as React from "react";

import { TIMELINE_ROOT_NAME } from "./timeline.constants";
import { type TimelineItemElement, type TimelineStatus } from "./timeline.types";
import { getItemStatus, getSortedEntries } from "./timeline.utils";

/**
 * Minimal port of `ReactStore` / `useStore` from `@base-ui/utils/store`: immutable state and selector
 * subscriptions through `useSyncExternalStore`.
 */
class ReactStore<State extends object> {
  state: State;
  private listeners = new Set<() => void>();
  private updateTick = 0;

  constructor(state: State) {
    this.state = state;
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

  set<K extends keyof State>(key: K, value: State[K]) {
    if (!Object.is(this.state[key], value)) {
      this.setState({ ...this.state, [key]: value });
    }
  }
}

export function useStore<State extends object, Value, Args extends Array<unknown>>(
  store: ReactStore<State>,
  selector: (state: State, ...args: Args) => Value,
  ...args: Args
): Value {
  function getSnapshot() {
    return selector(store.getSnapshot(), ...args);
  }
  return React.useSyncExternalStore(store.subscribe, getSnapshot, getSnapshot);
}

interface StoreState {
  items: Map<string, React.RefObject<TimelineItemElement | null>>;
}

function getItemIndex(state: StoreState, id: string) {
  const sortedEntries = getSortedEntries(Array.from(state.items.entries()));
  return sortedEntries.findIndex(([key]) => key === id);
}

export const selectors = {
  itemIndex: getItemIndex,
  nextItemStatus: (state: StoreState, id: string, activeIndex: number | undefined): TimelineStatus | undefined => {
    const currentIndex = getItemIndex(state, id);
    if (currentIndex === -1 || currentIndex === state.items.size - 1) {
      return undefined;
    }

    return getItemStatus(currentIndex + 1, activeIndex);
  }
};

type Store = ReturnType<typeof createStore>;

export function createStore() {
  const store = new ReactStore<StoreState>({ items: new Map() });

  function registerItem(id: string, ref: React.RefObject<TimelineItemElement | null>) {
    const items = new Map(store.state.items);
    items.set(id, ref);
    store.set("items", items);
  }

  function unregisterItem(id: string) {
    const items = new Map(store.state.items);
    items.delete(id);
    store.set("items", items);
  }

  return Object.assign(store, { registerItem, unregisterItem });
}

export const StoreContext = React.createContext<Store | null>(null);

export function useStoreContext(consumerName: string) {
  const context = React.useContext(StoreContext);
  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${TIMELINE_ROOT_NAME}\``);
  }
  return context;
}
