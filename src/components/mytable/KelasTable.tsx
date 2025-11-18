import { useEffect, useState } from "react";
import api from "../../api/axios";

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";

interface Kelas {
  id: number;
  nama_kelas: string;
  wali_kelas: string;
  sekretaris: string;
  tahun_ajaran: string;
}

export default function KelasTable() {
  const [kelasData, setKelasData] = useState<Kelas[]>([]);

  // fetch data kelas
  const loadKelas = async () => {
    try {
      const res = await api.get("/classes");
      setKelasData(res.data.data); // backend kirim { data: [...] }
    } catch (err) {
      console.error("Gagal fetch kelas:", err);
    }
  };

  useEffect(() => {
    loadKelas();
  }, []);

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <Table>
          {/* Header */}
          <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
            <TableRow>
              <TableCell
                isHeader
                className="px-5 py-3 text-theme-xs font-medium text-gray-500 text-start dark:text-gray-400"
              >
                Nama Kelas
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-theme-xs font-medium text-gray-500 text-start dark:text-gray-400"
              >
                Wali Kelas
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-theme-xs font-medium text-gray-500 text-start dark:text-gray-400"
              >
                Sekretaris
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-theme-xs font-medium text-gray-500 text-start dark:text-gray-400"
              >
                Tahun Ajaran
              </TableCell>
            </TableRow>
          </TableHeader>

          {/* Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {kelasData.map((kelas) => (
              <TableRow key={kelas.id}>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {kelas.nama_kelas}
                </TableCell>

                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {kelas.wali_kelas}
                </TableCell>

                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {kelas.sekretaris}
                </TableCell>

                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {kelas.tahun_ajaran}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
