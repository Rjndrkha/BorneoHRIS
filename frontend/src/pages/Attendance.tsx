/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Card,
  Space,
  DatePicker,
  Tag,
  Row,
  Col,
  Modal,
  Select,
} from "antd";
import {
  CheckCircleOutlined,
  DownloadOutlined,
  HistoryOutlined,
} from "@ant-design/icons";
import { useAttendance } from "../hooks/useAttendance";
import PageHeader from "../components/PageHeader";
import dayjs from "dayjs";
import { useEmployee } from "../hooks/useEmployee";

const Attendance: React.FC = () => {
  const { history, loading, fetchHistory, checkIn, exportAttendance } =
    useAttendance();
  const role = localStorage.getItem("role");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [filterUser, setFilterUser] = useState<string | undefined>();

  const { employees } = useEmployee();

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const onDateChange = (date: any, dateString: string | string[]) => {
    const formattedDate = date
      ? Array.isArray(dateString)
        ? dateString[0]
        : dateString
      : null;

    setSelectedDate(formattedDate);
    fetchHistory({
      date: formattedDate || undefined,
      userId: filterUser,
    });
  };

  const handleAttendance = (status: "HADIR" | "IZIN" | "SAKIT") => {
    Modal.confirm({
      title: `Konfirmasi Absensi`,
      content: `Apakah Anda yakin ingin mencatat kehadiran dengan status "${status}" hari ini?`,
      okText: "Ya, Absen",
      cancelText: "Batal",
      centered: true,
      onOk: () => {
        checkIn(status);
      },
    });
  };

  const onUserChange = (userId: string | undefined) => {
    setFilterUser(userId);
    fetchHistory({ userId, date: selectedDate || undefined });
  };

  const columns = [
    {
      title: "Tanggal",
      dataIndex: "date",
      key: "date",
      render: (date: string) => dayjs(date).format("DD MMMM YYYY HH:mm"),
    },
    ...(role === "HR_ADMIN"
      ? [
          {
            title: "Nama Karyawan",
            dataIndex: ["user", "name"],
            key: "userName",
          },
        ]
      : []),
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => {
        const color = status === "HADIR" ? "green" : "volcano";
        return <Tag color={color}>{status}</Tag>;
      },
    },
  ];

  return (
    <Space direction="vertical" size="large" className="w-full">
      <PageHeader
        title="Kehadiran & Absensi"
        subtitle="Kelola kehadiran harian Anda di sini"
      />

      {role === "KARYAWAN" && (
        <Card
          title="Absensi Pegawai"
          className="shadow-sm"
          extra={
            <span>
              {" "}
              <b>{dayjs().format("DD MMMM YYYY")}</b>
            </span>
          }
        >
          <Row gutter={16}>
            <Col span={24} className="flex flex-wrap gap-4">
              <Button
                type="primary"
                size="large"
                icon={<CheckCircleOutlined />}
                onClick={() => handleAttendance("HADIR")}
              >
                Check-in Hadir
              </Button>
              <Button size="large" onClick={() => handleAttendance("IZIN")}>
                Izin
              </Button>
              <Button
                size="large"
                danger
                onClick={() => handleAttendance("SAKIT")}
              >
                Sakit
              </Button>
            </Col>
          </Row>
        </Card>
      )}

      <Card
        title={
          <div className="flex justify-between items-center w-full">
            <span>
              <HistoryOutlined /> Riwayat Kehadiran
            </span>
            <Space>
              {role === "HR_ADMIN" && (
                <>
                  <Select
                    showSearch
                    allowClear
                    placeholder="Cari Nama Pegawai"
                    style={{ width: 220 }}
                    optionFilterProp="children"
                    onChange={onUserChange}
                  >
                    {employees.map((emp: any) => (
                      <Select.Option key={emp.id} value={emp.id}>
                        {emp.name}
                      </Select.Option>
                    ))}
                  </Select>
                  <Button
                    icon={<DownloadOutlined />}
                    onClick={exportAttendance}
                  >
                    Export CSV
                  </Button>
                </>
              )}

              <DatePicker
                format="YYYY-MM-DD"
                value={selectedDate ? dayjs(selectedDate) : null}
                onChange={(date, dateString) => {
                  onDateChange(date, dateString!);
                }}
                placeholder="Filter per tanggal"
              />
            </Space>
          </div>
        }
        className="shadow-sm"
      >
        <Table
          columns={columns}
          dataSource={history}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>
    </Space>
  );
};

export default Attendance;
