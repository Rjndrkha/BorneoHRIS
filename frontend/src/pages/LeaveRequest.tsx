/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  DatePicker,
  Tag,
  Space,
} from "antd";
import { CheckOutlined, CloseOutlined } from "@ant-design/icons";
import { useLeave } from "../hooks/useLeave";
import PageHeader from "../components/PageHeader";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

const LeaveRequest: React.FC = () => {
  const {
    leaves,
    loading,
    fetchLeaves,
    createRequest,
    updateStatus,
    exportLeavesCSV,
  } = useLeave();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchLeaves();
  }, [fetchLeaves]);

  const onFinish = (values: any) => {
    const payload = {
      startDate: values.range[0].format("YYYY-MM-DD"),
      endDate: values.range[1].format("YYYY-MM-DD"),
      reason: values.reason,
    };
    createRequest(payload);
    setIsModalOpen(false);
    form.resetFields();
  };

  const columns = [
    {
      title: "Karyawan",
      dataIndex: ["user", "name"],
      hidden: role === "KARYAWAN",
    },
    {
      title: "Mulai",
      dataIndex: "startDate",
      render: (d: string) => dayjs(d).format("DD/MM/YY"),
    },
    {
      title: "Selesai",
      dataIndex: "endDate",
      render: (d: string) => dayjs(d).format("DD/MM/YY"),
    },
    { title: "Alasan", dataIndex: "reason" },
    {
      title: "Status",
      dataIndex: "status",
      render: (status: string) => {
        const colors: any = {
          PENDING: "orange",
          APPROVED: "green",
          REJECTED: "red",
        };
        return <Tag color={colors[status]}>{status}</Tag>;
      },
    },
    ...(role === "HR_ADMIN"
      ? [
          {
            title: "Aksi",
            key: "action",
            render: (_: any, record: any) =>
              record.status === "PENDING" && (
                <Space>
                  <Button
                    type="primary"
                    size="small"
                    icon={<CheckOutlined />}
                    onClick={() => updateStatus(record.id, "APPROVED")}
                  >
                    Setuju
                  </Button>
                  <Button
                    danger
                    size="small"
                    icon={<CloseOutlined />}
                    onClick={() => updateStatus(record.id, "REJECTED")}
                  >
                    Tolak
                  </Button>
                </Space>
              ),
          },
        ]
      : []),
  ].filter((col) => !col.hidden);

  return (
    <div>
      <PageHeader
        title="Pengajuan Cuti"
        btnText={role === "KARYAWAN" ? "Ajukan Cuti" : undefined}
        onBtnClick={() => setIsModalOpen(true)}
      />

      {role === "HR_ADMIN" && (
        <Button onClick={exportLeavesCSV} style={{ marginBottom: 16 }}>
          Ekspor CSV
        </Button>
      )}

      <Table
        columns={columns}
        dataSource={leaves}
        rowKey="id"
        loading={loading}
      />

      <Modal
        title="Form Pengajuan Cuti"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="range"
            label="Rentang Tanggal"
            rules={[{ required: true }]}
          >
            <RangePicker
              className="w-full"
              disabledDate={(current) => {
                return current && current < dayjs().startOf("day");
              }}
            />
          </Form.Item>
          <Form.Item
            name="reason"
            label="Alasan Cuti"
            rules={[{ required: true }]}
          >
            <Input.TextArea rows={4} placeholder="Contoh: Acara keluarga" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default LeaveRequest;
