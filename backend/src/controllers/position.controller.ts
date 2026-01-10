import { Request, Response } from "express";
import * as positionService from "../services/position.service.js";

export const getPositions = async (req: Request, res: Response) => {
  try {
    const data = await positionService.getAllPositions();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil data jabatan" });
  }
};

export const addPosition = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Nama jabatan diperlukan" });
    }

    const data = await positionService.createPosition(name);
    res.status(201).json({ message: "Jabatan berhasil dibuat", data });
  } catch (error) {
    res.status(400).json({ message: "Gagal membuat jabatan" });
  }
};

export const removePosition = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "ID jabatan diperlukan" });
    }

    await positionService.deletePosition(id);
    res.status(200).json({ message: "Jabatan berhasil dihapus" });
  } catch (error) {
    res.status(400).json({ message: "Gagal menghapus jabatan" });
  }
};
