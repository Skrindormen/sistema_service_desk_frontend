import api from "./api.js";

export async function listLocals({ page = 1, limit = 100, order = "ASC", signal } = {}) {
  const response = await api.get("/locals", { params: { page, limit, order }, signal });
  const body = response.data || {};
  return {
    items: Array.isArray(body.data) ? body.data : [],
    pagination: body.pagination || {},
  };
}

export function createLocal(payload) {
  return api.post("/locals", payload);
}

export function updateLocal(id, payload) {
  return api.put("/locals/" + id, payload);
}

export function deactivateLocal(id) {
  return api.delete("/locals/" + id);
}
