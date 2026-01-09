import { Request, Response } from "express";
import { validateUserLogin } from "services/auth.service.js";

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Validasi input sederhana
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email dan password wajib diisi" });
    }

    const result = await validateUserLogin(email, password);

    if (!result) {
      return res.status(401).json({ message: "Email atau password salah" });
    }

    return res.status(200).json({
      message: "Login berhasil",
      data: result,
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({ message: "Terjadi kesalahan pada server" });
  }
};
