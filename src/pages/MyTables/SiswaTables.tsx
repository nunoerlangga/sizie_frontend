import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import SiswaTable from "../../components/mytable/SiswaTable";

export default function SiswaTables() {
  return (
    <>
      <PageMeta
        title="Data Siswa"
        description="Halaman untuk menampilkan daftar Siswa"
      />
      <PageBreadcrumb pageTitle="Siswa" />
      <div className="space-y-6">
        <SiswaTable/>
      </div>
    </>
  );
}
