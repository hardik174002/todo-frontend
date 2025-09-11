const API_BASE = "/http://192.168.64.6:8082/api";

async function handleResponse(res) {
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    const err = (data && data.message) || res.statusText || 'API error';
    throw new Error(err);
  }
  return data;
}

export async function fetchTodos() {
  const res = await fetch(`${API_BASE}/todos`);
  console.log('fetchTodos', res);
  return handleResponse(res);
}

export async function createTodo(payload) {
  const res = await fetch(`${API_BASE}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

export async function toggleTodo(id) {
  const res = await fetch(`${API_BASE}/todos/${id}/toggle`, {
    method: "PUT"
  });
  return handleResponse(res);
}
