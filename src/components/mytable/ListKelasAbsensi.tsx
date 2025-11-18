import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Link } from "react-router";

interface Kelas {
  id: number;
  nama_kelas: string;
}
export default function ListKelasAbsensi() {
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
    <div className="p-1 grid grid-cols-1 gap-3 overflow-hidden ">
      {kelasData.map((kelas) => (
        <Link
          key={kelas.id}
          to={`/absensi/${kelas.id}`}
          className="px-5 py-3 text-theme-xs font-medium text-gray-800 dark:text-white/90"
        >
          {kelas.nama_kelas}
        </Link>
      ))}
    </div>
  );
}
