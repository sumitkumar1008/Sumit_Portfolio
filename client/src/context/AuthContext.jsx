import { useCallback, useEffect, useState } from "react";
import { AuthContext } from "./authStore.js";
import { setAccessToken } from "../services/api.js";
import * as adminApi from "../services/admin.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    adminApi
      .refreshSession()
      .then((data) => {
        if (active && data?.accessToken) {
          setAccessToken(data.accessToken);
          setUser(data.user || { role: "admin" });
        }
      })
      .catch(() => {
        if (active) {
          setAccessToken(null);
          setUser(null);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (email, password) => {
    const data = await adminApi.loginAdmin(email, password);
    setAccessToken(data.accessToken);
    setUser(data.user || { email, role: "admin" });
    return data;
  }, []);

  const logout = useCallback(async () => {
    try {
      await adminApi.logoutAdmin();
    } finally {
      setAccessToken(null);
      setUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user), loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
