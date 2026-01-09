import React, { useState } from "react";
import { Layout, Menu, Button, Drawer, Typography, Space } from "antd";
import { useNavigate, Outlet, useLocation } from "react-router-dom";
import {
  DashboardOutlined,
  TeamOutlined,
  ApartmentOutlined,
  IdcardOutlined,
  CalendarOutlined,
  FileTextOutlined,
  LogoutOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
} from "@ant-design/icons";
import { useAuth } from "../hooks/useAuth";

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileVisible, setMobileVisible] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  const role = localStorage.getItem("role");
  const userName = localStorage.getItem("userName");

  const menuItems = [
    { key: "/dashboard", icon: <DashboardOutlined />, label: "Dashboard" },
    ...(role === "HR_ADMIN"
      ? [
          { key: "/employees", icon: <TeamOutlined />, label: "Karyawan" },
          {
            key: "/departments",
            icon: <ApartmentOutlined />,
            label: "Departemen",
          },
          { key: "/positions", icon: <IdcardOutlined />, label: "Jabatan" },
        ]
      : []),
    { key: "/attendance", icon: <CalendarOutlined />, label: "Absensi" },
    { key: "/leaves", icon: <FileTextOutlined />, label: "Cuti" },
  ];

  const NavigationMenu = (
    <Menu
      theme="light"
      mode="inline"
      selectedKeys={[location.pathname]}
      items={menuItems}
      onClick={({ key }) => {
        navigate(key);
        setMobileVisible(false);
      }}
      style={{ borderRight: 0, marginTop: 16 }}
    />
  );

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* SIDEBAR UNTUK DESKTOP */}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        theme="light"
        width={260}
        className="hidden md:block shadow-md fixed h-screen left-0 top-0 z-50"
      >
        <div className="h-[10rem] flex items-center justify-center border-b border-gray-100 ">
          {collapsed ? (
            <>
              <img
                src="https://tph.srs-ssms.com/images/CBIpreview.png"
                alt="Company Logo"
                className="w-10 h-10 mx-auto mb-4"
              ></img>
            </>
          ) : (
            <>
              <div className="flex flex-col items-center">
                <img
                  src="https://tph.srs-ssms.com/images/CBIpreview.png"
                  alt="Company Logo"
                  className="w-12 h-12 mx-auto mb-4"
                ></img>
                <h1 className="text-sm font-bold text-gray-800 mb-2">
                  Citra Borneo Indah
                </h1>
                <p className="text-gray-400">
                  Human Resource Information System
                </p>
              </div>
            </>
          )}
        </div>
        {NavigationMenu}
      </Sider>

      {/* DRAWER UNTUK MOBILE (AUTO-HIDE) */}
      <Drawer
        placement="left"
        onClose={() => setMobileVisible(false)}
        open={mobileVisible}
        bodyStyle={{ padding: 0 }}
        width={260}
        closable={false}
      >
        <div className="h-40 flex items-center px-6 border-b border-gray-100">
          <div className="flex flex-col items-center text-center">
            <img
              src="https://tph.srs-ssms.com/images/CBIpreview.png"
              alt="Company Logo"
              className="w-12 h-12 mx-auto mb-4"
            ></img>
            <h1 className="text-sm font-bold text-gray-800 mb-2">
              Citra Borneo Indah
            </h1>
            <p className="text-gray-400">Human Resource Information System</p>
          </div>
        </div>
        {NavigationMenu}
      </Drawer>

      <Layout
        style={{
          marginLeft: collapsed ? 80 : 260,
          transition: "all 0.2s",
        }}
        className="md:ml-0"
      >
        <style>{`
          @media (max-width: 768px) {
            .ant-layout { margin-left: 0 !important; }
          }
        `}</style>

        <Header className="bg-white px-4 flex justify-between items-center shadow-sm sticky top-0 z-40 h-16">
          <div className="flex items-center">
            {/* Toggle untuk Desktop */}
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              className="hidden md:flex items-center justify-center text-lg w-10 h-10"
            />
            {/* Hamburger untuk Mobile */}
            <Button
              type="text"
              icon={<MenuUnfoldOutlined />}
              onClick={() => setMobileVisible(true)}
              className="md:hidden flex items-center justify-center text-lg w-10 h-10"
            />
            <Text strong className="ml-2 text-gray-600">
              Portal HRIS
            </Text>
          </div>

          <Space size="middle" className="w-fit h-fit">
            <div className="flex flex-row justify-between gap-5 items-center h-fit">
              <div className="flex flex-col ">
                <Text strong className="block leading-tigh text-gray-600">
                  {userName}
                </Text>
                <Text
                  type="secondary"
                  className="uppercase text-[10px] text-gray-600"
                >
                  {role?.replace("_", " ")}
                </Text>
              </div>
              <Button
                type="primary"
                danger
                icon={<LogoutOutlined />}
                onClick={logout}
                className="flex items-center"
              >
                <span className="hidden xs:inline">Logout</span>
              </Button>
            </div>
          </Space>
        </Header>

        <Content className="p-4 md:p-8 bg-[#f0f2f5]">
          <div className="bg-white p-6 rounded-xl shadow-sm min-h-[calc(100vh-128px)] overflow-x-hidden">
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
