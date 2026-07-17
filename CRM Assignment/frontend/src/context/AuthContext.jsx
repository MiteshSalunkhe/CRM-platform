import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { apiRequest } from "../api/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("crmToken");

    if (!token) {
      setLoading(false);
      return;
    }

    apiRequest("/auth/profile")
      .then((result) => setUser(result.data.user))
      .catch(() => localStorage.removeItem("crmToken"))
      .finally(() => setLoading(false));
  }, []);

  const saveLogin = (data) => {
    localStorage.setItem("crmToken", data.token);
    setUser(data.user);
  };

  const login = async (formData) => {
    const result = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(formData),
    });
    saveLogin(result.data);
  };

  const register = async (formData) => {
    const result = await apiRequest("/auth/register", {
      method: "POST",
      body: JSON.stringify(formData),
    });
    saveLogin(result.data);
  };

  const logout = () => {
    localStorage.removeItem("crmToken");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
