import request from "supertest";
import app from "../src/server.js";
import { prisma } from "../src/lib/prisma.js";

describe("Auth API Endpoints", () => {
  afterAll(async () => {
    await prisma.$disconnect();
  });

  it("Harus berhasil login dengan kredensial yang benar", async () => {
    const res = await request(app as any)
      .post("/api/auth/login")
      .send({
        email: "admin@hris.com",
        password: "admin123",
      });

    expect(res.statusCode).toBe(200);

    expect(res.body.data).toHaveProperty("token");

    expect(res.body.data.user).toHaveProperty("role", "HR_ADMIN");
    expect(res.body).toHaveProperty("message", "Login berhasil");
  });
});
