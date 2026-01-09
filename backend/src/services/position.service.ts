import { prisma } from "../lib/prisma.js";

export const getAllPositions = async () => {
  return await prisma.position.findMany({
    include: {
      _count: {
        select: { users: true },
      },
    },
  });
};

export const createPosition = async (name: string) => {
  return await prisma.position.create({
    data: { name },
  });
};

export const updatePosition = async (id: string, name: string) => {
  return await prisma.position.update({
    where: { id },
    data: { name },
  });
};

export const deletePosition = async (id: string) => {
  return await prisma.position.delete({
    where: { id },
  });
};
