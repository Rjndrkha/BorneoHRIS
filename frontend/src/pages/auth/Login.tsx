import React from "react";
import { Form, Input, Button, Card } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useAuth } from "../../hooks/useAuth";

const Login: React.FC = () => {
  const { login, loading } = useAuth();

  return (
    <div className="flex justify-center items-center w-full h-screen bg-gradient-to-br from-green-300 via-green-400 to-green-500">
      <Card className="w-[20rem] md:w-[50rem] md:h-[25rem] shadow-lg border-0 flex items-center justify-center">
        <div className="flex flex-col md:flex-row justify-between items-center ">
          <div className="text-center mb-8 w-full md:w-[30rem] bg-white p-6 rounded-md shadow-sm">
            <img
              src="https://tph.srs-ssms.com/images/CBIpreview.png"
              alt="Company Logo"
              className="w-24 h-24 mx-auto mb-4"
            ></img>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Citra Borneo Indah
            </h1>
            <p className="text-gray-400">Human Resource Information System</p>
          </div>
          <div>
            <Form
              name="login_form"
              onFinish={login}
              layout="vertical"
              autoComplete="off"
            >
              <Form.Item
                name="email"
                label="Email"
                rules={[
                  {
                    required: true,
                    type: "email",
                    message: "Masukkan email valid!",
                  },
                ]}
              >
                <Input
                  prefix={<UserOutlined className="text-gray-300" />}
                  placeholder="admin@example.com"
                  size="large"
                />
              </Form.Item>

              <Form.Item
                name="password"
                label="Password"
                rules={[{ required: true, message: "Masukkan password!" }]}
              >
                <Input.Password
                  prefix={<LockOutlined className="text-gray-300" />}
                  placeholder="******"
                  size="large"
                />
              </Form.Item>

              <Form.Item className="mt-8">
                <Button
                  type="primary"
                  htmlType="submit"
                  className="w-full h-12 text-lg font-semibold bg-green-500 hover:bg-green-600 border-none"
                  loading={loading}
                >
                  Log in
                </Button>
              </Form.Item>
            </Form>
          </div>
        </div>
        <p className="text-center text-green-500 font-semibold ">
          By Rajendra Rakha Arya Prabaswara
        </p>
      </Card>
    </div>
  );
};

export default Login;
