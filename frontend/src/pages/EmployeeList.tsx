/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { Table, Input, Space, Button, Modal, Form, Tag } from "antd";
import {
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  FileExcelOutlined,
} from "@ant-design/icons";
import { useEmployee } from "../hooks/useEmployee";
import PageHeader from "../components/PageHeader";

const EmployeeList: React.FC = () => {
  const { employees, loading, fetchEmployees, deleteEmployee, exportCSV } =
    useEmployee();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const columns = [
    { title: "Nama", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    {
      title: "Status",
      dataIndex: "status",
      render: (s: boolean) => (
        <Tag color={s ? "green" : "red"}>{s ? "AKTIF" : "NON-AKTIF"}</Tag>
      ),
    },
    {
      title: "Aksi",
      key: "action",
      render: (_: any, record: any) => (
        <Space>
          <Button
            icon={<EditOutlined />}
            onClick={() => {
              form.setFieldsValue(record);
              setIsModalOpen(true);
            }}
          />
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => {
              Modal.confirm({
                title: "Hapus Karyawan?",
                onOk: () => deleteEmployee(record.id),
              });
            }}
          />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Manajemen Karyawan"
        btnText="Tambah Karyawan"
        onBtnClick={() => {
          form.resetFields();
          setIsModalOpen(true);
        }}
      />

      <div className="flex justify-between mb-4">
        <Input
          placeholder="Cari nama..."
          prefix={<SearchOutlined />}
          className="max-w-md"
          onChange={(e) => fetchEmployees(e.target.value)}
        />
        <Button icon={<FileExcelOutlined />} onClick={exportCSV}>
          Export CSV
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={employees}
        rowKey="id"
        loading={loading}
      />

      <Modal
        title="Form Karyawan"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={(v) => console.log(v)}>
          <Form.Item name="name" label="Nama" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default EmployeeList;
