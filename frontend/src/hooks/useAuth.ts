/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { message } from "antd";
import axiosInstance from "../api/axiosInstance";

export const useAuth = () => {
  const [loading, setLoading] = useState(false);

  const login = async (values: any) => {
    setLoading(true);
    try {
      const response = await axiosInstance.post("/auth/login", values);
      const { token, user } = response.data.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);
      localStorage.setItem("userName", user.name);

      message.success("Login Berhasil!");

      window.location.href = "/dashboard";
    } catch (error: any) {
      const errorMsg =
        error.response?.data?.message || "Email atau password salah!";
      message.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.clear();
    message.info("Anda telah logout");
    window.location.href = "/login";
  };

  return { login, loading, logout };
};
