import { Request, Response } from "express";
import * as employeeService from "../services/employee.service.js";

export const getEmployees = async (req: Request, res: Response) => {
  try {
    const { search, departmentId } = req.query;
    const employees = await employeeService.findAllEmployees(
      search as string,
      departmentId as string
    );
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil data karyawan" });
  }
};

export const addEmployee = async (req: Request, res: Response) => {
  try {
    const employee = await employeeService.createEmployee(req.body);
    res
      .status(201)
      .json({ message: "Karyawan berhasil ditambahkan", data: employee });
  } catch (error) {
    res.status(400).json({ message: "Gagal menambahkan karyawan", error });
  }
};

export const editEmployee = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const employee = await employeeService.updateEmployee(id, req.body);
    res
      .status(200)
      .json({ message: "Data berhasil diperbarui", data: employee });
  } catch (error) {
    res.status(400).json({ message: "Gagal memperbarui data" });
  }
};

export const removeEmployee = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await employeeService.deleteEmployee(id);
    res.status(200).json({ message: "Karyawan berhasil dihapus" });
  } catch (error) {
    res.status(400).json({ message: "Gagal menghapus karyawan" });
  }
};
