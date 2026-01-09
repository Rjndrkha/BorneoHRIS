/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { Table, Input, Space, Button, Modal, Form, Tag, Select } from "antd";
import {
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  FileExcelOutlined,
} from "@ant-design/icons";
import { useEmployee } from "../hooks/useEmployee";
import PageHeader from "../components/PageHeader";
import { useDepartment } from "../hooks/useDepartment";
import { usePosition } from "../hooks/usePosition";

const EmployeeList: React.FC = () => {
  const {
    employees,
    loading,
    fetchEmployees,
    deleteEmployee,
    exportCSV,
    addEmployee,
    updateEmployee,
  } = useEmployee();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const { departments } = useDepartment();
  const { positions } = usePosition();

  const [editingId, setEditingId] = useState<string | null>(null);

  const handleEdit = (record: any) => {
    setEditingId(record.id);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  const onFinish = async (values: any) => {
    if (editingId) {
      await updateEmployee(editingId, values);
    } else {
      await addEmployee(values);
    }
    setIsModalOpen(false);
    setEditingId(null);
    form.resetFields();
  };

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
          <Button icon={<EditOutlined />} onClick={() => handleEdit(record)} />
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
        title={editingId ? "Edit Karyawan" : "Tambah Karyawan"}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={() => form.submit()}
        confirmLoading={loading}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={{ password: "borneo123" }}
        >
          <Form.Item name="name" label="Nama" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          {!editingId && (
            <Form.Item
              name="password"
              label="Password Default"
              tooltip="Password otomatis untuk login pertama kali"
            >
              <Input
                value="borneo123"
                readOnly
                className="bg-gray-50 font-mono"
                style={{ color: "#888" }}
              />
            </Form.Item>
          )}
          <Form.Item
            name="departmentId"
            label="Departemen"
            rules={[{ required: true }]}
          >
            <Select placeholder="Pilih Departemen">
              {departments.map((dept: any) => (
                <Select.Option key={dept.id} value={dept.id}>
                  {dept.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="positionId"
            label="Jabatan"
            rules={[{ required: true }]}
          >
            <Select placeholder="Pilih Jabatan">
              {positions.map((pos: any) => (
                <Select.Option key={pos.id} value={pos.id}>
                  {pos.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default EmployeeList;
