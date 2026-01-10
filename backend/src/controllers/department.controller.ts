import { Request, Response } from "express";
import * as departmentService from "../services/department.service.js";

export const getDepartments = async (req: Request, res: Response) => {
  try {
    const data = await departmentService.getAllDepartments();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error fetching departments" });
  }
};

export const addDepartment = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Department name is required" });
    }

    const data = await departmentService.createDepartment(name);
    res.status(201).json(data);
  } catch (error) {
    res.status(400).json({ message: "Error creating department" });
  }
};
