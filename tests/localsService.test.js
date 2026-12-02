import assert from "node:assert/strict";
import test from "node:test";
import api from "../src/services/api.js";
import { createLocal, deactivateLocal, listAllLocals, listLocals, updateLocal } from "../src/services/locals.js";

test("serviço de locais usa os endpoints e payloads definidos no OpenAPI", async (t) => {
  const original = { get: api.get, post: api.post, put: api.put, delete: api.delete };
  const calls = [];
  api.get = async (path, config) => {
    calls.push({ method: "GET", path, params: config.params });
    return { data: { data: [{ id: 8, nome: "Laboratório 8" }], pagination: { page: 2, totalPages: 3, total: 25 } } };
  };
  api.post = async (path, payload) => { calls.push({ method: "POST", path, payload }); };
  api.put = async (path, payload) => { calls.push({ method: "PUT", path, payload }); };
  api.delete = async (path) => { calls.push({ method: "DELETE", path }); };
  t.after(() => Object.assign(api, original));

  const result = await listLocals({ page: 2, limit: 10, order: "DESC" });
  await createLocal({ nome: "Laboratório 9", descricao: null });
  await updateLocal(8, { nome: "Laboratório 8 atualizado" });
  await deactivateLocal(8);

  assert.equal(result.items[0].id, 8);
  assert.equal(result.pagination.totalPages, 3);
  assert.deepEqual(calls, [
    { method: "GET", path: "/locals", params: { page: 2, limit: 10, order: "DESC" } },
    { method: "POST", path: "/locals", payload: { nome: "Laboratório 9", descricao: null } },
    { method: "PUT", path: "/locals/8", payload: { nome: "Laboratório 8 atualizado" } },
    { method: "DELETE", path: "/locals/8" },
  ]);
});

test("carrega todas as páginas de locais mantendo sinal e ordem", async (t) => {
  const originalGet = api.get;
  const calls = [];
  api.get = async (path, config) => {
    calls.push({ path, params: config.params, signal: config.signal });
    return {
      data: {
        data: [{ id: config.params.page }],
        pagination: { totalPages: 3 },
      },
    };
  };
  t.after(() => { api.get = originalGet; });

  const controller = new AbortController();
  const result = await listAllLocals({ limit: 2, order: "DESC", signal: controller.signal });

  assert.deepEqual(result.map((local) => local.id), [1, 2, 3]);
  assert.deepEqual(calls.map(({ params }) => params.page), [1, 2, 3]);
  assert.ok(calls.every(({ path, params, signal }) =>
    path === "/locals" && params.limit === 2 && params.order === "DESC" && signal === controller.signal,
  ));
});
