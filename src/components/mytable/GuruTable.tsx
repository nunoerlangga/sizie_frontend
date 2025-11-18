import { useEffect, useState } from "react";
import api from "../../api/axios";

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
interface Guru {
  id: number;
  username: string;
  password: string;
  role: string;
  active: boolean;
  nama_lengkap: string;
  nip: string;
  mapel: string;
  no_telp: string;
  wali_kelas: string;
}

export default function GuruTable() {
  const [guruData, setGuruData] = useState<Guru[]>([]);

  // fetch data siswa
  const loadGuru = async () => {
    try {
      const res = await api.get("/teachers");
      setGuruData(res.data.data); // backend kirim { data: [...] }
    } catch (err) {
      console.error("Gagal fetch guru:", err);
    }
  };

  useEffect(() => {
    loadGuru();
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
                NIP
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-theme-xs font-medium text-gray-500 text-start dark:text-gray-400"
              >
                Mata Pelajaran
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-theme-xs font-medium text-gray-500 text-start dark:text-gray-400"
              >
                No. Telephone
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
            {guruData.map((guru) => (
              <TableRow key={guru.id}>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {guru.username}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {guru.password}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {(() => {
                    if (guru.role === "waliKelas") return "Wali Kelas";
                    if (guru.role === "guru") return "Guru";
                  })()}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {guru.active ? "active" : "inactive"}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {guru.nama_lengkap}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {guru.nip}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {guru.mapel}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {guru.no_telp}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {guru.wali_kelas}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
