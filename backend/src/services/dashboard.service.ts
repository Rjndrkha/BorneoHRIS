import { prisma } from "../lib/prisma.js";

export const getHRDashboardStats = async () => {
  // 1. Hitung Total Karyawan & Karyawan Aktif
  const totalEmployees = await prisma.user.count({
    where: { role: "KARYAWAN" },
  });

  const activeEmployees = await prisma.user.count({
    where: {
      role: "KARYAWAN",
      status: true, // Menggunakan field status yang kita buat di schema
    },
  });

  // 2. Rekap Absensi Hari Ini
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const attendanceToday = await prisma.attendance.count({
    where: {
      date: { gte: today },
    },
  });

  // 3. Rekap Cuti (Pending Approval)
  const pendingLeaves = await prisma.leave.count({
    where: { status: "PENDING" },
  });

  // 4. Data Chart: Karyawan per Departemen (Untuk UI Dashboard yang lebih oke)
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
  // Statistik khusus untuk login user sebagai Karyawan
  const totalMyAttendance = await prisma.attendance.count({
    where: { userId },
  });
  const totalMyLeave = await prisma.leave.count({ where: { userId } });

  return {
    totalMyAttendance,
    totalMyLeave,
    // Bisa ditambah data absensi terakhir
    lastAttendance: await prisma.attendance.findFirst({
      where: { userId },
      orderBy: { date: "desc" },
    }),
  };
};
