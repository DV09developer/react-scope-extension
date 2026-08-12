import type { Scope, ScopeValue } from "./types";

export function createScope<T extends ScopeValue>(
  initialValue?: T
): Scope<T> {
  const id = Symbol("react-scope");

  let snapshot = initialValue ?? ({} as T);

  let destroyed = false;

  const listeners = new Set<() => void>();

  function expose(value: T) {
    if (destroyed) {
      throw new Error(
        "Cannot expose values on a destroyed scope."
      );
    }

    snapshot = value;

    listeners.forEach((listener) => {
      listener();
    });
  }

  function getSnapshot(): T {
    return snapshot;
  }

  function subscribe(listener: () => void) {
    if (destroyed) {
      return () => {};
    }

    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  }

  function destroy() {
    if (destroyed) {
      return;
    }

    destroyed = true;
    listeners.clear();
  }

  return {
    id,
    expose,
    getSnapshot,
    subscribe,
    destroy,
  };
}