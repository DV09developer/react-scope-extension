import { describe, expect, it, vi } from "vitest";
import { createScope } from "./Scope";

describe("Scope", () => {
  it("creates a unique scope instance", () => {
    const scope1 = createScope();
    const scope2 = createScope();

    expect(scope1.id).not.toBe(scope2.id);
  });

  it("exposes values", () => {
    const scope = createScope();

    scope.expose({
      count: 10,
      name: "Divyesh",
    });

    expect(scope.getSnapshot()).toEqual({
      count: 10,
      name: "Divyesh",
    });
  });

  it("notifies subscribers when scope changes", () => {
    const scope = createScope();

    const listener = vi.fn();

    scope.subscribe(listener);

    scope.expose({
      count: 1,
    });

    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("allows subscribers to unsubscribe", () => {
    const scope = createScope();

    const listener = vi.fn();

    const unsubscribe = scope.subscribe(listener);

    unsubscribe();

    scope.expose({
      count: 1,
    });

    expect(listener).not.toHaveBeenCalled();
  });

  it("destroys the scope", () => {
    const scope = createScope();

    scope.destroy();

    expect(() =>
      scope.expose({
        count: 1,
      })
    ).toThrow();
  });
});