import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import RegistrationStatusBadge from "../components/RegistrationStatusBadge";
import { downloadRegistrationDocument } from "../utils/downloadRegistrationDocument";
import { useRegistrations } from "../utils/RegistrationContext";

function MyRegistrationPage() {
  const { myRegistration, isMineLoading, isMineError } = useRegistrations();

  const download = async () => {
    try {
      await downloadRegistrationDocument(myRegistration);
    } catch {
      toast.error("Dokumen gagal diunduh.");
    }
  };

  if (isMineLoading) return <p>Memuat pendaftaran...</p>;
  if (isMineError) return <p role="alert">Pendaftaran gagal dimuat. Coba muat ulang halaman.</p>;
  if (!myRegistration) {
    return (
      <section className="rounded-xl bg-white p-6">
        <h1 className="text-2xl font-bold">Pendaftaran Saya</h1>
        <p className="mt-3">Belum ada pendaftaran.</p>
        <Link to="/pendaftaran" className="mt-4 inline-block text-blue-800 underline">Isi formulir</Link>
      </section>
    );
  }

  const fields = [
    ["Nama", myRegistration.full_name],
    ["Email", myRegistration.email],
    ["Telepon", myRegistration.phone],
    ["Tanggal Lahir", myRegistration.birth_date],
    ["Asal Sekolah", myRegistration.school_origin],
    ["Program Studi", myRegistration.study_program?.name],
    ["Alamat", myRegistration.address],
  ];

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-blue-950">Pendaftaran Saya</h1>
      <dl className="mt-5 grid gap-4 sm:grid-cols-2">
        {fields.map(([label, value]) => (
          <div key={label}>
            <dt className="text-sm text-gray-500">{label}</dt>
            <dd className="font-medium text-gray-800">{value || "-"}</dd>
          </div>
        ))}
        <div>
          <dt className="mb-1 text-sm text-gray-500">Status</dt>
          <dd><RegistrationStatusBadge status={myRegistration.status} /></dd>
        </div>
      </dl>
      <div className="mt-6 border-t pt-4">
        <h2 className="font-semibold">Dokumen</h2>
        {myRegistration.document_path
          ? <button type="button" onClick={download} className="mt-2 text-blue-800 underline">Unduh dokumen</button>
          : <p className="mt-2 text-gray-500">Belum ada dokumen.</p>}
      </div>
    </section>
  );
}

export default MyRegistrationPage;
