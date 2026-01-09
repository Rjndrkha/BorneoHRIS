import { prisma } from "lib/prisma.js";

export const getAllDepartments = async () => {
  return await prisma.department.findMany({
    include: { _count: { select: { users: true } } },
  });
};

export const createDepartment = async (name: string) => {
  return await prisma.department.create({ data: { name } });
};

export const deleteDepartment = async (id: string) => {
  return await prisma.department.delete({ where: { id } });
};
