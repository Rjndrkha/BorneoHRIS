/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useCallback } from "react";
import axiosInstance from "../api/axiosInstance";
import { message } from "antd";

export const useLeave = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchLeaves = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get("/leaves");
      setLeaves(res.data);
    } catch (err) {
      message.error("Gagal memuat data cuti");
    } finally {
      setLoading(false);
    }
  }, []);

  const createRequest = async (values: any) => {
    try {
      await axiosInstance.post("/leaves/request", values);
      message.success("Pengajuan cuti berhasil dikirim!");
      fetchLeaves();
    } catch (err: any) {
      message.error(err.response?.data?.message || "Gagal mengajukan cuti");
    }
  };

  const updateStatus = async (id: string, status: "APPROVED" | "REJECTED") => {
    try {
      await axiosInstance.patch(`/leaves/${id}/status`, { status });
      message.success(`Status cuti diperbarui menjadi ${status}`);
      fetchLeaves();
    } catch (err: any) {
      message.error(
        err.response?.data?.message || "Gagal memperbarui status cuti"
      );
    }
  };

  return { leaves, loading, fetchLeaves, createRequest, updateStatus };
};
