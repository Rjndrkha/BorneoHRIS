/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useCallback, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";
import { message } from "antd";

export const useDashboard = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get("/dashboard");
      setData(res.data);
    } catch (err) {
      message.error("Gagal mengambil data statistik dashboard");
    } finally {
      setLoading(false);
    }
  }, []);


  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return { data, loading, refreshStats: fetchStats };
};
