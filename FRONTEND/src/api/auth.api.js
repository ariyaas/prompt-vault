import api from "./axios";


export const setupAdminAPI = (data) => {
  return api.post("/auth/setup-admin", data);
};


// ✅ NAMED EXPORT
export const loginAPI = (data) => {
  return api.post("/auth/login", data);
};

export const adminExistsAPI = () => {
  return api.get("/auth/admin-exists");
};

export const changePasswordAPI = (data) => {
  return api.post("/auth/change-password", data);
};
