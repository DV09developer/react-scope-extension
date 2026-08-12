export type ScopeValue = Record<string, unknown>;

export type ScopeId = symbol;

export interface Scope<T extends ScopeValue = ScopeValue> {
  readonly id: ScopeId;

  expose(value: T): void;

  getSnapshot(): T;

  subscribe(listener: () => void): () => void;

  destroy(): void;
}