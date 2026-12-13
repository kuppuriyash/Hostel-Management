import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8081";

const api = axios.create({
  baseURL: `${API_BASE}/api/users`,
  headers: { "Content-Type": "application/json" },
});

export const fetchUsers = () => api.get("/");
export const createUser = (user) => api.post("/", user);
export const deleteUser = (id) => api.delete(`/${id}`);
export const updatePaymentStatus = (id, status) => api.put(`/${id}/payment-status`, null, {
  params: { status },
});
