import { useEffect, useState } from "react";
import api from "../../api/axios";

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";

interface Absensi {
  id: number;
  tanggal: string;
  nama_wali_kelas: string;
  nama_sekretaris: string;
  nama_siswa: string;
  nama_kelas: string;
  status: string;
}

export default function AbsensiTable() {
  const [absensiData, setAbsensiData] = useState<Absensi[]>([]);

  // fetch data tanggal
  const loadAbsensi = async () => {
    try {
      const res = await api.get("/attendance");
      setAbsensiData(res.data.data); // backend kirim { data: [...] }
    } catch (err) {
      console.error("Gagal fetch absensi:", err);
    }
  };

  useEffect(() => {
    loadAbsensi();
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
                Tanggal
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-theme-xs font-medium text-gray-500 text-start dark:text-gray-400"
              >
                Input oleh Wali Kelas/Sekretaris
              </TableCell>
              <TableCell
                isHeader
                className="px-5 py-3 text-theme-xs font-medium text-gray-500 text-start dark:text-gray-400"
              >
                Nama Siswa
              </TableCell>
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
                Status
              </TableCell>
            </TableRow>
          </TableHeader>

          {/* Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {absensiData.map((absensi) => (
              <TableRow key={absensi.id}>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {absensi.tanggal}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {absensi.nama_wali_kelas ?? absensi.nama_sekretaris}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {absensi.nama_siswa}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {absensi.nama_kelas}
                </TableCell>
                <TableCell className="px-5 py-4 font-medium text-gray-800 text-theme-sm dark:text-white/90">
                  {absensi.status}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
