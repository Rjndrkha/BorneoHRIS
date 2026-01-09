import { prisma } from "../lib/prisma.js";

export const createLeaveRequest = async (userId: string, data: any) => {
  return await prisma.leave.create({
    data: {
      ...data,
      userId,
      status: "PENDING",
    },
  });
};

export const updateLeaveStatus = async (
  leaveId: string,
  status: "APPROVED" | "REJECTED"
) => {
  return await prisma.leave.update({
    where: { id: leaveId },
    data: { status },
  });
};

export const getLeaves = async (userId?: string) => {
  return await prisma.leave.findMany({
    where: userId ? { userId } : {},
    include: { user: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });
};
