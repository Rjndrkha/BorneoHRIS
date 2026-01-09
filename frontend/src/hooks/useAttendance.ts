/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useCallback } from "react";
import axiosInstance from "../api/axiosInstance";
import { message } from "antd";

export const useAttendance = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchHistory = useCallback(
    async (filters?: { userId?: string; date?: string }) => {
      setLoading(true);
      try {
        const res = await axiosInstance.get("/attendance/history", {
          params: filters,
        });
        setHistory(res.data);
      } catch (err) {
        message.error("Gagal memuat riwayat absensi");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const checkIn = async (status: "HADIR" | "IZIN" | "SAKIT") => {
    try {
      await axiosInstance.post("/attendance/check-in", { status });
      message.success("Absensi berhasil dicatat!");
      fetchHistory();
    } catch (err: any) {
      message.error(err.response?.data?.message || "Gagal absen");
    }
  };

  return { history, loading, fetchHistory, checkIn };
};
