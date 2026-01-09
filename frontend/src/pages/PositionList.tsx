import React, { useEffect, useState } from "react";
import { Table, Modal, Form, Input } from "antd";
import { usePosition } from "../hooks/usePosition";
import PageHeader from "../components/PageHeader";

const PositionList: React.FC = () => {
  const { positions, loading, fetchPositions, addPosition } = usePosition();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchPositions();
  }, [fetchPositions]);

  const onFinish = async (values: { name: string }) => {
    await addPosition(values.name);
    setIsModalOpen(false);
    form.resetFields();
  };

  const columns = [
    { title: "Nama Jabatan", dataIndex: "name", key: "name" },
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
        title="Manajemen Jabatan"
        btnText="Tambah Jabatan"
        onBtnClick={() => setIsModalOpen(true)}
      />

      <Table
        columns={columns}
        dataSource={positions}
        rowKey="id"
        loading={loading}
      />

      <Modal
        title="Tambah Jabatan Baru"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="name"
            label="Nama Jabatan"
            rules={[
              { required: true, message: "Nama jabatan tidak boleh kosong" },
            ]}
          >
            <Input placeholder="Contoh: Senior Manager, IT Staff, dll" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default PositionList;
