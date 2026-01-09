import { Parser } from "json2csv";

export const convertToCSV = (data: any[], fields: string[]) => {
  try {
    const opts = { fields };
    const parser = new Parser(opts);
    return parser.parse(data);
  } catch (err) {
    throw new Error("Gagal mengonversi data ke CSV");
  }
};
