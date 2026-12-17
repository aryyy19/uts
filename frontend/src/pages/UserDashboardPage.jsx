import { Link } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";
import { useRegistrations } from "../utils/RegistrationContext";
import RegistrationStatusBadge from "../components/RegistrationStatusBadge";
import { getRegistrationStatus } from "../utils/registrationStatus";

function UserDashboardPage() {
  const { user } = useAuth();
  const { myRegistration, isMineLoading, isMineError } = useRegistrations();
  const status = myRegistration ? getRegistrationStatus(myRegistration.status) : null;
  return <div className="space-y-6">
    <section className="rounded-xl bg-blue-950 p-7 text-white"><h1 className="text-2xl font-bold">Selamat datang, {user.name}</h1><p className="mt-2 text-blue-100">Pantau proses pendaftaran mahasiswa baru Anda.</p></section>
    <section className="rounded-xl bg-white p-6 shadow-sm"><h2 className="text-xl font-bold text-blue-950">Status Pendaftaran</h2>
      {isMineLoading ? <p className="mt-3">Memuat status...</p>
        : isMineError ? <p className="mt-3" role="alert">Status gagal dimuat. Coba muat ulang halaman.</p>
          : myRegistration ? <div className="mt-3"><RegistrationStatusBadge status={myRegistration.status} /><p className="mt-2 text-gray-700">{status.description}</p></div>
            : <p className="mt-3">Anda belum mengisi formulir pendaftaran.</p>}
      {!isMineLoading && !isMineError && <Link to={myRegistration ? "/pendaftaran-saya" : "/pendaftaran"} className="mt-4 inline-block rounded-lg bg-blue-950 px-5 py-2 text-white">{myRegistration ? "Lihat Pendaftaran Saya" : "Mulai Pendaftaran"}</Link>}
    </section>
    <section className="rounded-xl bg-white p-6 shadow-sm"><h2 className="text-xl font-bold text-blue-950">Petunjuk Pendaftaran</h2><ol className="mt-3 list-inside list-decimal space-y-2 text-gray-700"><li>Isi formulir dan pilih program studi.</li><li>Unggah dokumen pendukung bila diperlukan.</li><li>Pantau status pada halaman Pendaftaran Saya.</li></ol></section>
  </div>;
}
export default UserDashboardPage;
