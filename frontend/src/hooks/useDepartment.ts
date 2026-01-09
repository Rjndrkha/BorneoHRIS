/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useCallback, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";
import { message } from "antd";

export const useDepartment = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchDepartments = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get("/departments");
      setDepartments(res.data);
    } catch (err) {
      message.error("Gagal mengambil data departemen");
    } finally {
      setLoading(false);
    }
  }, []);

  const addDepartment = async (name: string) => {
    try {
      await axiosInstance.post("/departments", { name });
      message.success("Departemen berhasil ditambahkan");
      fetchDepartments();
    } catch (err) {
      message.error("Gagal menambahkan departemen");
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  return { departments, loading, fetchDepartments, addDepartment };
};
