import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/auth/Login";
import MainLayout from "../layouts/MainLayout";
import Dashboard from "../pages/Dashboard";
import NotFound from "../pages/NotFound";
import EmployeeList from "../pages/EmployeeList";
import Attendance from "../pages/Attendance";
import LeaveRequest from "../pages/LeaveRequest";
import DepartmentList from "../pages/DepartmentList";
import PositionList from "../pages/PositionList";

const AppRouter = () => {
  const isAuthenticated = !!localStorage.getItem("token");

  return (
    <Routes>
      =
      <Route
        path="/login"
        element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />}
      />
      <Route
        path="/"
        element={isAuthenticated ? <MainLayout /> : <Navigate to="/login" />}
      >
        <Route index element={<Navigate to="/dashboard" />} />
        <Route path="dashboard" element={<Dashboard />} />

        <Route path="employees" element={<EmployeeList />} />

        <Route path="attendance" element={<Attendance />} />

        <Route path="leaves" element={<LeaveRequest />} />

        <Route path="departments" element={<DepartmentList />} />

        <Route path="positions" element={<PositionList />} />
      </Route>
      {/* 404 Handler - Harus di paling bawah */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRouter;
