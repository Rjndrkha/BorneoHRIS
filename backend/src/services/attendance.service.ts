import { prisma } from "../lib/prisma.js";

export const logAttendance = async (
  userId: string,
  status: "HADIR" | "IZIN" | "SAKIT" | "ALFA"
) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const existingAttendance = await prisma.attendance.findFirst({
    where: {
      userId,
      date: {
        gte: today,
      },
    },
  });

  if (existingAttendance) {
    throw new Error("Anda sudah melakukan absensi hari ini.");
  }

  return await prisma.attendance.create({
    data: {
      userId,
      status,
      date: new Date(),
    },
  });
};

export const getAttendanceHistory = async (userId?: string, date?: string) => {
  const whereClause: any = {};

  if (userId) {
    whereClause.userId = userId;
  }

  if (date) {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    whereClause.date = {
      gte: startOfDay,
      lte: endOfDay,
    };
  }

  return await prisma.attendance.findMany({
    where: whereClause,
    include: {
      user: { select: { name: true, department: { select: { name: true } } } },
    },
    orderBy: { date: "desc" },
  });
};
