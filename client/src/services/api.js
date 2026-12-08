import axios from "axios";

const defaultBaseURL = import.meta.env.DEV ? "http://localhost:5000/api/v1" : "/api/v1";
const baseURL = import.meta.env.VITE_API_URL || defaultBaseURL;
const apiOrigin = baseURL.startsWith("http") ? baseURL.replace(/\/api\/v1\/?$/, "") : "";

export const resolveResumeUrl = (resumeUrl, { view = false } = {}) => {
  const raw = resumeUrl || "/resume.pdf";
  const resolved = raw.startsWith("/api/") ? `${apiOrigin}${raw}` : raw;
  if (!view || !raw.startsWith("/api/")) return resolved;
  return `${resolved}${resolved.includes("?") ? "&" : "?"}view=1`;
};

const api = axios.create({
  baseURL,
  withCredentials: true,
  timeout: 5000,
});

let accessToken = null;
export const setAccessToken = (t) => {
  accessToken = t;
};
export const getAccessToken = () => accessToken;

api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

let refreshPromise = null;

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    if (
      error.response?.status === 401 &&
      original &&
      !original._retry &&
      !String(original.url).includes("/auth/login") &&
      !String(original.url).includes("/auth/refresh")
    ) {
      original._retry = true;
      try {
        if (!refreshPromise) {
          refreshPromise = axios
            .post(`${baseURL}/auth/refresh`, {}, { withCredentials: true })
            .then((r) => {
              const token = r.data?.data?.accessToken || null;
              setAccessToken(token);
              return token;
            })
            .catch(() => {
              setAccessToken(null);
              return null;
            })
            .finally(() => {
              refreshPromise = null;
            });
        }
        const newToken = await refreshPromise;
        if (newToken) {
          original.headers.Authorization = `Bearer ${newToken}`;
          return api(original);
        }
      } catch {
        setAccessToken(null);
      }
    }
    return Promise.reject(error);
  }
);

export default api;
