import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createStore } from "../../src/store.js";

describe("createStore", () => {
  it("empieza vacío", () => {
    const store = createStore();
    assert.deepEqual(store.list(), []);
  });

  it("agrega un item con id incremental y nombre recortado", () => {
    const store = createStore();

    const first = store.add("  alfa  ");
    const second = store.add("beta");

    assert.deepEqual(first, { id: 1, name: "alfa" });
    assert.deepEqual(second, { id: 2, name: "beta" });
    assert.deepEqual(store.list(), [
      { id: 1, name: "alfa" },
      { id: 2, name: "beta" },
    ]);
  });

  it("continúa los ids a partir del estado inicial", () => {
    const store = createStore([{ id: 4, name: "previo" }]);
    assert.deepEqual(store.add("nuevo"), { id: 5, name: "nuevo" });
  });

  it("rechaza un nombre vacío", () => {
    const store = createStore();
    assert.throws(() => store.add("   "), { message: "El nombre es obligatorio", status: 400 });
    assert.throws(() => store.add(undefined), { status: 400 });
    assert.deepEqual(store.list(), []);
  });

  it("no expone el arreglo interno", () => {
    const store = createStore();
    store.add("alfa");
    store.list().pop();
    assert.deepEqual(store.list(), [{ id: 1, name: "alfa" }]);
  });
});
