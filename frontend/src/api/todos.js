const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (response.status === 204) return null;

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || `Request failed (${response.status})`);
  }
  return payload.data;
}

export function getTodos() {
  return request("/todos");
}

export function addTodo(text) {
  return request("/todos", {
    method: "POST",
    body: JSON.stringify({ text }),
  });
}

export function updateTodo(id, updates) {
  return request(`/todos/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(updates),
  });
}

export function deleteTodo(id) {
  return request(`/todos/${encodeURIComponent(id)}`, { method: "DELETE" });
}

export function clearCompletedTodos() {
  return request("/todos/completed", { method: "DELETE" });
}