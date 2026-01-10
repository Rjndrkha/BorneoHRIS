/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useCallback } from "react";
import axiosInstance from "../api/axiosInstance";
import { message } from "antd";
import dayjs from "dayjs";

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

  const exportAttendance = async () => {
    try {
      const response = await axiosInstance.get("/attendance/export", {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `rekap-absensi-${dayjs().format("YYYY-MM-DD")}.csv`
      );
      document.body.appendChild(link);
      link.click();
    } catch (err) {
      message.error("Gagal eksport absensi");
    }
  };

  return { history, loading, fetchHistory, checkIn, exportAttendance };
};
