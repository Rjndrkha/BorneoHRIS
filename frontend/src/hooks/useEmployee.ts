/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useCallback } from "react";
import axiosInstance from "../api/axiosInstance";
import { message } from "antd";

export const useEmployee = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchEmployees = useCallback(async (search = "") => {
    setLoading(true);
    try {
      const res = await axiosInstance.get(`/employees?search=${search}`);
      setEmployees(res.data);
    } catch (err) {
      message.error("Gagal mengambil data karyawan");
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteEmployee = async (id: string) => {
    try {
      await axiosInstance.delete(`/employees/${id}`);
      message.success("Karyawan berhasil dihapus");
      fetchEmployees();
    } catch (err) {
      message.error("Gagal menghapus karyawan");
    }
  };

  const exportCSV = async () => {
    try {
      const response = await axiosInstance.get("/employees/export", {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "daftar-karyawan.csv");
      link.click();
    } catch (err) {
      message.error("Gagal export CSV");
    }
  };

  return { employees, loading, fetchEmployees, deleteEmployee, exportCSV };
};
