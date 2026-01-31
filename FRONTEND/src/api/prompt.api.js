import api from "./axios";

export const getPromptsAPI = (params) =>
  api.get("/prompts", { params });

export const getPromptByIdAPI = (id) =>
  api.get(`/prompts/${id}`);

export const createPromptAPI = (data) =>
  api.post("/prompts", data);

export const updatePromptAPI = (id, data) =>
  api.put(`/prompts/${id}`, data);

export const deletePromptAPI = (id) =>
  api.delete(`/prompts/${id}`);
