// Every request carries the cookie (credentials: "include") and errors become real Error objects
export async function api(path, { method = "GET", body } = {}) {
  const isForm = body instanceof FormData;
  const BASE = import.meta.env.VITE_API_URL || "";
// ...
const res = await fetch(`${BASE}/api${path}`, {
    method,
    credentials: "include",
    headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}
