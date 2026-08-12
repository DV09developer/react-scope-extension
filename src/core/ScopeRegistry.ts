import type { Scope } from "./types";

export class ScopeRegistry {
  private scopes = new Map<symbol, Scope>();

  register(scope: Scope) {
    this.scopes.set(scope.id, scope);
  }

  get(id: symbol) {
    return this.scopes.get(id);
  }

  unregister(scope: Scope) {
    this.scopes.delete(scope.id);
  }

  has(id: symbol) {
    return this.scopes.has(id);
  }

  clear() {
    this.scopes.clear();
  }

  get size() {
    return this.scopes.size;
  }
}