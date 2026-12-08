import api from "./api.js";

export const loginAdmin = async (email, password) => {
  const res = await api.post("/auth/login", { email, password });
  return res.data.data;
};

export const refreshSession = async () => {
  const res = await api.post("/auth/refresh");
  return res.data.data;
};

export const logoutAdmin = async () => {
  await api.post("/auth/logout");
};

export const updateProfileAdmin = async (payload) => {
  const res = await api.put("/profile", payload);
  return res.data.data;
};

export const createProjectAdmin = async (payload) => {
  const res = await api.post("/projects", payload);
  return res.data.data;
};

export const updateProjectAdmin = async (id, payload) => {
  const res = await api.put(`/projects/${id}`, payload);
  return res.data.data;
};

export const deleteProjectAdmin = async (id) => {
  await api.delete(`/projects/${id}`);
};

export const createSkillAdmin = async (payload) => {
  const res = await api.post("/skills", payload);
  return res.data.data;
};

export const deleteSkillAdmin = async (id) => {
  await api.delete(`/skills/${id}`);
};

export const createExperienceAdmin = async (payload) => {
  const res = await api.post("/experience", payload);
  return res.data.data;
};

export const deleteExperienceAdmin = async (id) => {
  await api.delete(`/experience/${id}`);
};

export const fetchMessagesAdmin = async () => {
  const res = await api.get("/messages");
  return res.data.data;
};

export const markMessageReadAdmin = async (id, read) => {
  const res = await api.patch(`/messages/${id}`, { read });
  return res.data.data;
};

export const deleteMessageAdmin = async (id) => {
  await api.delete(`/messages/${id}`);
};

export const uploadImageAdmin = async (file) => {
  const formData = new FormData();
  formData.append("image", file);
  const res = await api.post("/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data.data;
};

export const uploadResumeAdmin = async (file) => {
  const formData = new FormData();
  formData.append("resume", file);
  const res = await api.post("/upload/resume", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data.data;
};
