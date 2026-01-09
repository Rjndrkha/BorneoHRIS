import React from "react";
import { Button, Result } from "antd";
import { useNavigate } from "react-router-dom";

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen w-full items-center justify-center bg-gray-50">
      <Result
        status="404"
        title="404"
        subTitle="Maaf, halaman yang Anda kunjungi tidak ditemukan."
        extra={
          <Button type="primary" onClick={() => navigate("/dashboard")}>
            Kembali ke Dashboard
          </Button>
        }
      />
    </div>
  );
};

export default NotFound;
