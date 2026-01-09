import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("admin123", 10);

  // 1. Seed Department
  const itDept = await prisma.department.upsert({
    where: { name: "IT" },
    update: {},
    create: { name: "IT" },
  });

  const hrDept = await prisma.department.upsert({
    where: { name: "Human Resources" },
    update: {},
    create: { name: "Human Resources" },
  });

  // 2. Seed Position
  const managerPos = await prisma.position.upsert({
    where: { name: "Manager" },
    update: {},
    create: { name: "Manager" },
  });

  const staffPos = await prisma.position.upsert({
    where: { name: "Staff" },
    update: {},
    create: { name: "Staff" },
  });

  // 3. Seed Admin HR
  const admin = await prisma.user.upsert({
    where: { email: "admin@hris.com" },
    update: {},
    create: {
      email: "admin@hris.com",
      name: "Admin HR Utama",
      password: hashedPassword,
      role: "HR_ADMIN",
      departmentId: hrDept.id,
      positionId: managerPos.id,
    },
  });

  // 4. Seed Karyawan Contoh
  const employeePass = await bcrypt.hash("karyawan123", 10);
  await prisma.user.upsert({
    where: { email: "budi@hris.com" },
    update: {},
    create: {
      email: "budi@hris.com",
      name: "Budi Santoso",
      password: employeePass,
      role: "KARYAWAN",
      departmentId: itDept.id,
      positionId: staffPos.id,
    },
  });

  console.log(
    "✅ Seeding berhasil: Admin (admin@hris.com) & Karyawan (budi@hris.com) telah dibuat."
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
