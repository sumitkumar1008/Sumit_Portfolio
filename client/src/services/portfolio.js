import api from "./api";

export const fetchProfile = async () => {
  const res = await api.get("/profile");
  return res.data.data;
};

export const fetchProjects = async (params) => {
  const res = await api.get("/projects", { params });
  return res.data.data;
};

export const fetchProjectBySlug = async (slug) => {
  const res = await api.get(`/projects/${slug}`);
  return res.data.data;
};

export const fetchSkills = async () => {
  const res = await api.get("/skills");
  return res.data.data;
};

export const fetchExperiences = async () => {
  const res = await api.get("/experience");
  return res.data.data;
};

export const fetchGithubStats = async () => {
  const res = await api.get("/github/stats");
  return res.data.data;
};

export const submitMessage = async (payload) => {
  const res = await api.post("/messages", payload);
  return res.data.data;
};
