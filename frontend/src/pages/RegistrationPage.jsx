import RegistrationForm from "../components/RegistrationForm";
import { Link } from "react-router-dom";
import { useRegistrations } from "../utils/RegistrationContext";

function RegistrationPage() {
  const { myRegistration, isMineLoading, isMineError } = useRegistrations();
  return (
    <div>
      <div className="mx-auto max-w-6xl">
        {/* Header halaman */}
        <div className="mb-7 rounded-xl bg-blue-950 px-6 py-8 text-white shadow-md">
          <p className="mb-2 text-sm font-medium tracking-wider text-blue-200">
            SISTEM INFORMASI AKADEMIK
          </p>

          <h1 className="text-2xl font-bold md:text-3xl">
            Pendaftaran Mahasiswa Baru
          </h1>

          <p className="mt-2 text-sm text-blue-100">
            Silakan lengkapi formulir berikut untuk melakukan pendaftaran
            mahasiswa baru.
          </p>
        </div>

        {/* Formulir khusus untuk menambahkan data pendaftaran */}
        {isMineLoading ? <p>Memeriksa pendaftaran...</p> : isMineError ? <p role="alert">Gagal memeriksa pendaftaran. Coba muat ulang halaman.</p> : myRegistration ? <section className="rounded-xl bg-white p-6"><p>Anda sudah mengirim pendaftaran.</p><Link to="/pendaftaran-saya" className="text-blue-800 underline">Lihat pendaftaran saya</Link></section> : <RegistrationForm />}

        {/* Footer halaman */}
        <footer className="py-6 text-center text-xs text-gray-500">
          Sistem Pendaftaran Mahasiswa Baru
        </footer>
      </div>
    </div>
  );
}

export default RegistrationPage;
