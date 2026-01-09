import { Request, Response } from "express";
import * as employeeService from "../services/employee.service.js";
import { convertToCSV } from "lib/csv.helper.js";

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
    console.log(req.body);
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

export const exportEmployeesCSV = async (req: Request, res: Response) => {
  try {
    const employees = await employeeService.findAllEmployees();

    // Mapping data agar rapi di Excel/CSV
    const mappedData = employees.map((emp) => ({
      Nama: emp.name,
      Email: emp.email,
      Departemen: emp.department?.name || "-",
      Jabatan: emp.position?.name || "-",
      Tanggal_Bergabung: emp.createdAt,
    }));

    const fields = [
      "Nama",
      "Email",
      "Departemen",
      "Jabatan",
      "Tanggal_Bergabung",
    ];
    const csv = convertToCSV(mappedData, fields);

    res.header("Content-Type", "text/csv");
    res.attachment("daftar-karyawan.csv");
    return res.send(csv);
  } catch (error) {
    res.status(500).json({ message: "Gagal ekspor CSV" });
  }
};
