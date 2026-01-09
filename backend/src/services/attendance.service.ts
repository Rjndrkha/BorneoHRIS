import { prisma } from "../lib/prisma.js";

export const logAttendance = async (
  userId: string,
  status: "HADIR" | "IZIN" | "SAKIT" | "ALFA"
) => {
  // Cek apakah sudah absen hari ini (mencegah double absen)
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

export const getAttendanceHistory = async (userId?: string) => {
  return await prisma.attendance.findMany({
    where: userId ? { userId } : {},
    include: {
      user: {
        select: {
          name: true,
          email: true,
          department: { select: { name: true } },
        },
      },
    },
    orderBy: { date: "desc" },
  });
};
