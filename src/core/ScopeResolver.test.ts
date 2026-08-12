import { describe, expect, it } from "vitest";

import { createScope } from "./Scope";
import { ScopeResolver } from "./ScopeResolver";

describe("ScopeResolver", () => {
  it("registers a scope", () => {
    const resolver = new ScopeResolver();

    const scope = createScope();

    const handle = resolver.register(scope);

    expect(resolver.resolve(handle)).toBe(scope);
  });

  it("returns undefined for an unknown handle", () => {
    const resolver = new ScopeResolver();

    const scope = createScope();

    const handle = resolver.register(scope);

    resolver.unregister(handle);

    expect(resolver.resolve(handle)).toBeUndefined();
  });

  it("unregisters a scope", () => {
    const resolver = new ScopeResolver();

    const scope = createScope();

    const handle = resolver.register(scope);

    expect(resolver.has(handle)).toBe(true);

    resolver.unregister(handle);

    expect(resolver.has(handle)).toBe(false);
  });

  it("keeps scope instances isolated", () => {
    const resolver = new ScopeResolver();

    const scope1 = createScope();
    const scope2 = createScope();

    const handle1 = resolver.register(scope1);
    const handle2 = resolver.register(scope2);

    expect(resolver.resolve(handle1)).toBe(scope1);
    expect(resolver.resolve(handle2)).toBe(scope2);

    expect(resolver.resolve(handle1)).not.toBe(scope2);
    expect(resolver.resolve(handle2)).not.toBe(scope1);
  });

  it("can track multiple scopes", () => {
    const resolver = new ScopeResolver();

    const scope1 = createScope();
    const scope2 = createScope();
    const scope3 = createScope();

    resolver.register(scope1);
    resolver.register(scope2);
    resolver.register(scope3);

    expect(resolver.size).toBe(3);
  });

  it("clears all registered scopes", () => {
    const resolver = new ScopeResolver();

    const scope1 = createScope();
    const scope2 = createScope();

    const handle1 = resolver.register(scope1);
    const handle2 = resolver.register(scope2);

    resolver.clear();

    expect(resolver.size).toBe(0);
    expect(resolver.resolve(handle1)).toBeUndefined();
    expect(resolver.resolve(handle2)).toBeUndefined();
  });
});