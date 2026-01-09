/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useCallback, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";
import { message } from "antd";

export const usePosition = () => {
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchPositions = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get("/positions");
      setPositions(res.data);
    } catch (err) {
      message.error("Gagal mengambil data jabatan");
    } finally {
      setLoading(false);
    }
  }, []);

  const addPosition = async (name: string) => {
    try {
      await axiosInstance.post("/positions", { name });
      message.success("Jabatan berhasil ditambahkan");
      fetchPositions();
    } catch (err) {
      message.error("Gagal menambahkan jabatan");
    }
  };

  useEffect(() => {
    fetchPositions();
  }, [fetchPositions]);

  return { positions, loading, fetchPositions, addPosition };
};
