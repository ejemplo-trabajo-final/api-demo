import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import { createApp } from "../../src/app.js";

describe("API e2e", () => {
  let server;
  let baseUrl;

  before(async () => {
    server = createApp().listen(0, "127.0.0.1");
    await new Promise((resolve) => server.once("listening", resolve));
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  });

  it("GET /health responde ok", async () => {
    const response = await fetch(`${baseUrl}/health`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: "ok" });
  });

  it("GET /smoke-test responde ok", async () => {
    const response = await fetch(`${baseUrl}/smoke-test`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: "ok" });
  });

  it("GET /items devuelve la lista vacía", async () => {
    const response = await fetch(`${baseUrl}/items`);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), []);
  });

  it("POST /items crea un item y GET /items lo incluye", async () => {
    const created = await fetch(`${baseUrl}/items`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: "cuaderno" }),
    });

    assert.equal(created.status, 201);
    assert.deepEqual(await created.json(), { id: 1, name: "cuaderno" });

    const list = await fetch(`${baseUrl}/items`);
    assert.deepEqual(await list.json(), [{ id: 1, name: "cuaderno" }]);
  });

  it("POST /items sin nombre responde 400", async () => {
    const response = await fetch(`${baseUrl}/items`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: "  " }),
    });

    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), { error: "El nombre es obligatorio" });
  });
});
