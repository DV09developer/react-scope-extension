import type { Scope } from "./types";

export interface ScopeHandle {
  readonly id: symbol;
}

export class ScopeResolver {
  private scopes = new Map<symbol, Scope>();

  register(scope: Scope): ScopeHandle {
    const handle: ScopeHandle = {
      id: Symbol("scope-handle"),
    };

    this.scopes.set(handle.id, scope);

    return handle;
  }

  resolve(handle: ScopeHandle): Scope | undefined {
    return this.scopes.get(handle.id);
  }

  unregister(handle: ScopeHandle): void {
    this.scopes.delete(handle.id);
  }

  has(handle: ScopeHandle): boolean {
    return this.scopes.has(handle.id);
  }

  clear(): void {
    this.scopes.clear();
  }

  get size(): number {
    return this.scopes.size;
  }
}