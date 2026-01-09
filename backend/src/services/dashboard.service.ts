import { prisma } from "../lib/prisma.js";

export const getHRDashboardStats = async () => {
  const totalEmployees = await prisma.user.count({
    where: { role: "KARYAWAN" },
  });

  const activeEmployees = await prisma.user.count({
    where: {
      role: "KARYAWAN",
      status: true,
    },
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const attendanceToday = await prisma.attendance.count({
    where: {
      date: { gte: today },
    },
  });

  const pendingLeaves = await prisma.leave.count({
    where: { status: "PENDING" },
  });

  const employeesByDept = await prisma.department.findMany({
    select: {
      name: true,
      _count: { select: { users: true } },
    },
  });

  return {
    stats: {
      totalEmployees,
      activeEmployees,
      attendanceToday,
      pendingLeaves,
    },
    chartData: employeesByDept,
  };
};

export const getEmployeeDashboardStats = async (userId: string) => {

  const totalMyAttendance = await prisma.attendance.count({
    where: { userId },
  });
  const totalMyLeave = await prisma.leave.count({ where: { userId } });

  return {
    totalMyAttendance,
    totalMyLeave,
    lastAttendance: await prisma.attendance.findFirst({
      where: { userId },
      orderBy: { date: "desc" },
    }),
  };
};
