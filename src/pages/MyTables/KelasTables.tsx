import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import KelasTable from "../../components/mytable/KelasTable";

export default function KelasTables() {
  return (
    <>
      <PageMeta
        title="Data Kelas"
        description="Halaman untuk menampilkan daftar kelas"
      />
      <PageBreadcrumb pageTitle="Kelas" />
      <div className="space-y-6">
          <KelasTable />
      </div>
    </>
  );
}
