import ComponentCard from "../../components/common/ComponentCard";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import ListKelasAbsensi from "../../components/mytable/ListKelasAbsensi";

export default function AbsensiTables() {
  return (
    <>
      <PageMeta
        title="Data Absensi"
        description="Halaman untuk menampilkan daftar Absensi"
      />
      <PageBreadcrumb pageTitle="Absensi" />
      
      <div className="space-y-6">
       <ComponentCard title="Pilih Kelas">
          <ListKelasAbsensi />
        </ComponentCard>
      </div>
    </>
  );
}
