import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import GuruTable from "../../components/mytable/GuruTable";

export default function GuruTables() {
  return (
    <>
      <PageMeta
        title="Data Guru"
        description="Halaman untuk menampilkan daftar guru"
      />
      <PageBreadcrumb pageTitle="Guru" />
      <div className="space-y-6">
          <GuruTable />
      </div>
    </>
  );
}
