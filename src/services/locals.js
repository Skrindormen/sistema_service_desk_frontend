import api from "./api.js";

export async function listLocals({ page = 1, limit = 100, order = "ASC", signal } = {}) {
  const response = await api.get("/locals", { params: { page, limit, order }, signal });
  const body = response.data || {};
  return {
    items: Array.isArray(body.data) ? body.data : [],
    pagination: body.pagination || {},
  };
}

export async function listAllLocals({ limit = 100, order = "ASC", signal } = {}) {
  const firstPage = await listLocals({ page: 1, limit, order, signal });
  const items = [...firstPage.items];
  const totalPages = Math.max(1, Number(firstPage.pagination.totalPages || 1));

  for (let page = 2; page <= totalPages; page += 1) {
    const result = await listLocals({ page, limit, order, signal });
    items.push(...result.items);
  }

  return items;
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
