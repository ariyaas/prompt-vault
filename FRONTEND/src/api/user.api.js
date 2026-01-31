import api from "./axios";

export const getUsersAPI = () => api.get("/users");

export const createUserAPI = (data) =>
  api.post("/users", data);

export const updateUserAPI = (id, data) =>
  api.put(`/users/${id}`, data);

export const toggleUserStatusAPI = (id) =>
  api.patch(`/users/${id}/status`);

export const resetUserPasswordAPI = (id, data) =>
  api.patch(`/users/${id}/password`, data);

export const deleteUserAPI = (id) =>
  api.delete(`/users/${id}`);
