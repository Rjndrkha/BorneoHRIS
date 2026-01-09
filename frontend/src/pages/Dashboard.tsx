/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Row, Col, Spin, Card } from "antd";
import {
  UserOutlined,
  TeamOutlined,
  CalendarOutlined,
  FileDoneOutlined,
} from "@ant-design/icons";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import { useDashboard } from "../hooks/useDashboard";
import StatCard from "../components/StatCard";
import PageHeader from "../components/PageHeader";

const Dashboard: React.FC = () => {
  const { data, loading } = useDashboard();
  const userName = localStorage.getItem("userName");
  const role = localStorage.getItem("role");

  const COLORS = ["#1890ff", "#52c41a", "#faad14", "#f5222d", "#722ed1"];

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spin size="large" tip="Memuat statistik..." />
      </div>
    );
  }

  const formattedChartData =
    data?.chartData?.map((item: any) => ({
      name: item.name,
      value: item._count.users,
    })) || [];

  return (
    <div>
      <PageHeader
        title="Dashboard Overview"
        subtitle={`Selamat datang kembali, ${userName}`}
      />

      {role === "HR_ADMIN" ? (
        <>

          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} lg={6}>
              <StatCard
                title="Total Karyawan"
                value={data?.stats?.totalEmployees || 0}
                icon={<TeamOutlined />}
                color="#1890ff"
              />
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <StatCard
                title="Karyawan Aktif"
                value={data?.stats?.activeEmployees || 0}
                icon={<UserOutlined />}
                color="#52c41a"
              />
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <StatCard
                title="Absensi Hari Ini"
                value={data?.stats?.attendanceToday || 0}
                icon={<CalendarOutlined />}
                color="#faad14"
              />
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <StatCard
                title="Pending Cuti"
                value={data?.stats?.pendingLeaves || 0}
                icon={<FileDoneOutlined />}
                color="#f5222d"
              />
            </Col>
          </Row>

          <Row gutter={[16, 16]} className="mt-8">
            <Col xs={24} lg={12}>
              <Card
                title="Distribusi Karyawan per Departemen"
                className="shadow-sm border-0"
              >
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={formattedChartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        label
                      >
                        {formattedChartData.map((_: any, index: number) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </Col>

            <Col xs={24} lg={12}>
              <Card
                title="Jumlah Karyawan (Bar Chart)"
                className="shadow-sm border-0"
              >
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={formattedChartData}>
                      <XAxis dataKey="name" />
                      <YAxis allowDecimals={false} />
                      <Tooltip cursor={{ fill: "transparent" }} />
                      <Bar
                        dataKey="value"
                        fill="#1890ff"
                        radius={[4, 4, 0, 0]}
                        barSize={40}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </Col>
          </Row>
        </>
      ) : (
       
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12}>
            <StatCard
              title="Total Kehadiran Saya"
              value={data?.totalMyAttendance || 0}
              icon={<CalendarOutlined />}
              color="#1890ff"
            />
          </Col>
          <Col xs={24} sm={12}>
            <StatCard
              title="Total Cuti Saya"
              value={data?.totalMyLeave || 0}
              icon={<FileDoneOutlined />}
              color="#722ed1"
            />
          </Col>
        </Row>
      )}
    </div>
  );
};

export default Dashboard;
