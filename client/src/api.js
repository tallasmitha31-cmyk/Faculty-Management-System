const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...(options.headers || {}) }
    });
  } catch {
    throw new Error("Cannot reach the backend. Make sure the server is running on port 5000.");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed.");
  return data;
}

export const api = {
  getFaculty: (search = "") => request(`/faculty?search=${encodeURIComponent(search)}`),
  addFaculty: (body) => request("/faculty", { method: "POST", body: JSON.stringify(body) }),
  updateFaculty: (id, body) => request(`/faculty/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  deleteFaculty: (id) => request(`/faculty/${id}`, { method: "DELETE" }),
  getAttendance: (date) => request(`/attendance?date=${date}`),
  saveAttendance: (body) => request("/attendance", { method: "PUT", body: JSON.stringify(body) })
};
