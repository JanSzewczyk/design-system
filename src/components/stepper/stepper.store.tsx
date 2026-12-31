import * as React from "react";

import { ROOT_NAME } from "./stepper.constants";
import { type StepperNavigationDirection } from "./stepper.types";
import { NOOP } from "./stepper.utils";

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
  const getSnapshot = () => selector(store.getSnapshot(), ...args);
  return React.useSyncExternalStore(store.subscribe, getSnapshot, getSnapshot);
}

export interface StepState {
  value: string;
  completed: boolean;
  disabled: boolean;
}

interface StoreState {
  steps: Map<string, StepState>;
  value: string;
  hasValidate: boolean;
}

interface StepperState {
  steps: Map<string, StepState>;
  value: string;
}

export interface StepperStoreContext {
  isValueControlled: boolean;
  onValueChange: (value: string) => void;
  onValueComplete: (value: string, completed: boolean) => void;
  onValueAdd: (value: string) => void;
  onValueRemove: (value: string) => void;
  onValidate?: (value: string, direction: StepperNavigationDirection) => boolean | Promise<boolean>;
}

export const selectors = {
  step: (state: StoreState, value: string) => state.steps.get(value),
  steps: (state: StoreState) => state.steps,
  value: (state: StoreState) => state.value
};

const stepperStateCache = new WeakMap<StoreState, StepperState>();

function getStepperState(state: StoreState) {
  let stepperState = stepperStateCache.get(state);
  if (!stepperState) {
    stepperState = { steps: state.steps, value: state.value };
    stepperStateCache.set(state, stepperState);
  }
  return stepperState;
}

type StepperStore = ReturnType<typeof createStepperStore>;

export function createStepperStore(state: StoreState) {
  const store = new ReactStore<StoreState, StepperStoreContext>(state, {
    isValueControlled: false,
    onValueAdd: NOOP,
    onValueChange: NOOP,
    onValueComplete: NOOP,
    onValueRemove: NOOP
  });

  function setContext(context: Partial<StepperStoreContext>) {
    Object.assign(store.context, context);
  }

  function setValue(value: string) {
    if (Object.is(store.state.value, value)) return;
    store.context.onValueChange(value);
    if (!store.context.isValueControlled) store.set("value", value);
  }

  async function setValueWithValidation(value: string, direction: StepperNavigationDirection) {
    if (!store.state.hasValidate) {
      setValue(value);
      return true;
    }

    try {
      const isValid = await store.context.onValidate?.(value, direction);
      if (isValid) setValue(value);
      return isValid;
    } catch {
      return false;
    }
  }

  function addStep(value: string, completed: boolean, disabled: boolean) {
    const steps = new Map(store.state.steps);
    steps.set(value, { completed, disabled, value });
    store.set("steps", steps);
    store.context.onValueAdd(value);
  }

  function removeStep(value: string) {
    const steps = new Map(store.state.steps);
    steps.delete(value);
    store.set("steps", steps);
    store.context.onValueRemove(value);
  }

  function setStep(value: string, completed: boolean, disabled: boolean) {
    const step = store.state.steps.get(value);
    if (!step) return;
    if (step.completed === completed && step.disabled === disabled) return;

    const steps = new Map(store.state.steps);
    steps.set(value, { ...step, completed, disabled });
    store.set("steps", steps);

    if (completed !== step.completed) {
      store.context.onValueComplete(value, completed);
    }
  }

  return Object.assign(store, {
    addStep,
    removeStep,
    setContext,
    setStep,
    setValue,
    setValueWithValidation
  });
}

export const StoreContext = React.createContext<StepperStore | null>(null);

export function useStoreContext(consumerName: string) {
  const context = React.useContext(StoreContext);
  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${ROOT_NAME}\``);
  }
  return context;
}

/**
 * Subscribes to the stepper state (`steps` and the active `value`) of the closest `Stepper`.
 */
export function useStepper<T>(selector: (state: StepperState) => T): T {
  const store = useStoreContext("useStepper");
  return useStore(store, (state: StoreState) => selector(getStepperState(state)));
}

export { useStore };
