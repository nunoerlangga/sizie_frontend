import { useEffect, useState } from "react";
import api from "../../api/axios";

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
interface Siswa {
  id: number;
  username: string;
  password: string;
  role: string;
  active: boolean;
  nama_lengkap: string;
  nis: string;
  jenis_kelamin: string;
  nama_kelas: string;
}

export default function SiswaTable() {
  const [siswaData, setsiswaData] = useState<Siswa[]>([]);

  // fetch data siswa
  const loadSiswa = async () => {
    try {
      const res = await api.get("/students");
      setsiswaData(res.data.data); // backend kirim { data: [...] }
    } catch (err) {
      console.error("Gagal fetch siswa:", err);
    }
  };

  useEffect(() => {
    loadSiswa();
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
                Username
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-theme-xs font-medium text-gray-500 text-start dark:text-gray-400"
              >
                Password
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-theme-xs font-medium text-gray-500 text-start dark:text-gray-400"
              >
                Role
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-theme-xs font-medium text-gray-500 text-start dark:text-gray-400"
              >
                Active
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-theme-xs font-medium text-gray-500 text-start dark:text-gray-400"
              >
                Nama Lengkap
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-theme-xs font-medium text-gray-500 text-start dark:text-gray-400"
              >
                NIS
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-theme-xs font-medium text-gray-500 text-start dark:text-gray-400"
              >
                Jenis Kelamin
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-theme-xs font-medium text-gray-500 text-start dark:text-gray-400"
              >
                Nama Kelas
              </TableCell>
            </TableRow>
          </TableHeader>

          {/* Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {siswaData.map((siswa) => (
              <TableRow key={siswa.id}>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {siswa.username}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {siswa.password}
                </TableCell>

                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {siswa.role}
                </TableCell>

                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {siswa.active ? "active" : "inactive"}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {siswa.nama_lengkap}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {siswa.nis}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {siswa.jenis_kelamin}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {siswa.nama_kelas}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
