import bcrypt from "bcrypt";
import { prisma } from "lib/prisma.js";

export const findAllEmployees = async (
  search?: string,
  departmentId?: string
) => {
  return await prisma.user.findMany({
    where: {
      role: "KARYAWAN",
      // Poin 3: Fitur Pencarian & Filter
      AND: [
        search
          ? {
              OR: [
                { name: { contains: search, mode: "insensitive" } },
                { email: { contains: search, mode: "insensitive" } },
              ],
            }
          : {},
        departmentId ? { departmentId } : {},
      ],
    },
    include: {
      department: true,
      position: true,
    },
    orderBy: { createdAt: "desc" },
  });
};

export const createEmployee = async (data: any) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  return await prisma.user.create({
    data: {
      ...data,
      password: hashedPassword,
      role: "KARYAWAN",
    },
  });
};

export const updateEmployee = async (id: string, data: any) => {
  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }
  return await prisma.user.update({
    where: { id },
    data,
  });
};

export const deleteEmployee = async (id: string) => {
  return await prisma.user.delete({
    where: { id },
  });
};
