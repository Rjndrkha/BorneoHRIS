import React, { useEffect, useState } from "react";
import { Table, Modal, Form, Input } from "antd";
import { useDepartment } from "../hooks/useDepartment";
import PageHeader from "../components/PageHeader";

const DepartmentList: React.FC = () => {
  const { departments, loading, fetchDepartments, addDepartment } =
    useDepartment();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  const onFinish = async (values: { name: string }) => {
    await addDepartment(values.name);
    setIsModalOpen(false);
    form.resetFields();
  };

  const columns = [
    { title: "Nama Departemen", dataIndex: "name", key: "name" },
    {
      title: "Jumlah Karyawan",
      dataIndex: ["_count", "users"],
      key: "count",
      render: (count: number) => `${count || 0} Orang`,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Manajemen Departemen"
        btnText="Tambah Departemen"
        onBtnClick={() => setIsModalOpen(true)}
      />

      <Table
        columns={columns}
        dataSource={departments}
        rowKey="id"
        loading={loading}
      />

      <Modal
        title="Tambah Departemen Baru"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="name"
            label="Nama Departemen"
            rules={[{ required: true }]}
          >
            <Input placeholder="Contoh: IT Support, Marketing, dll" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default DepartmentList;
