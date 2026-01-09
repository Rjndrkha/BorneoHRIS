/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useCallback, use, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";
import { message } from "antd";

export const useEmployee = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const role = localStorage.getItem("role");

  const fetchEmployees = useCallback(
    async (search = "") => {
      if (role !== "HR_ADMIN") return;
      setLoading(true);
      try {
        const res = await axiosInstance.get(`/employees?search=${search}`);
        setEmployees(res.data);
      } catch (err) {
        message.error("Gagal mengambil data karyawan");
      } finally {
        setLoading(false);
      }
    },
    [role]
  );

  const addEmployee = async (data: any) => {
    setLoading(true);
    try {
      await axiosInstance.post("/employees", data);
      message.success("Karyawan berhasil ditambahkan");
      await fetchEmployees();
    } catch (err: any) {
      message.error(
        err.response?.data?.message || "Gagal menambahkan karyawan"
      );
    } finally {
      setLoading(false);
    }
  };

  const updateEmployee = async (id: string, data: any) => {
    setLoading(true);
    try {
      await axiosInstance.put(`/employees/${id}`, data);
      message.success("Data karyawan berhasil diperbarui");
      await fetchEmployees();
    } catch (err: any) {
      message.error(err.response?.data?.message || "Gagal memperbarui data");
    } finally {
      setLoading(false);
    }
  };

  const deleteEmployee = async (id: string) => {
    setLoading(true);
    try {
      await axiosInstance.delete(`/employees/${id}`);
      message.success("Karyawan berhasil dihapus");
      fetchEmployees();
    } catch (err) {
      message.error("Gagal menghapus karyawan");
    } finally {
      setLoading(false);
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

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  return {
    employees,
    loading,
    fetchEmployees,
    deleteEmployee,
    exportCSV,
    addEmployee,
    updateEmployee,
  };
};
