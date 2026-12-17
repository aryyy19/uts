import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

// Mengambil fungsi hapus data dari RegistrationContext
import { useRegistrations } from "../utils/RegistrationContext";

// Mengimpor tabel pendaftar
import RegistrationTable from "../components/RegistrationTable";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import apiClient from "../utils/apiClient";
import { downloadRegistrationDocument } from "../utils/downloadRegistrationDocument";
import { registrationStatuses } from "../utils/registrationStatus";

function AdminPage() {
  // Mengambil fungsi untuk menghapus data pendaftaran
  const { deleteRegistration } = useRegistrations();
  const queryClient = useQueryClient();
  const { data: summary, isLoading: summaryLoading, isError: summaryError } = useQuery({ queryKey: ["registration-summary"], queryFn: async () => (await apiClient.get("/registration-summary")).data.data });

  const handleStatus = async (id, status) => {
    try {
      await apiClient.patch(`/registrations/${id}/status`, { status });
      await Promise.all([queryClient.invalidateQueries({ queryKey: ["registrations"] }), queryClient.invalidateQueries({ queryKey: ["registration-summary"] })]);
      toast.success("Status berhasil diperbarui.");
    } catch (error) { toast.error(error.response?.data?.message || "Gagal memperbarui status."); }
  };

  const handleDocument = async (item) => {
    try {
      await downloadRegistrationDocument(item);
    } catch { toast.error("Dokumen gagal diunduh."); }
  };

  // Menggunakan navigate untuk berpindah halaman
  const navigate = useNavigate();

  // Menangani proses penghapusan data pendaftar
  const handleDelete = async (id) => {
    // Meminta konfirmasi sebelum menghapus data
    if (!window.confirm("Apakah Anda yakin ingin menghapus data ini?")) {
      return;
    }

    try {
      // Menghapus data melalui RegistrationContext
      await deleteRegistration(id);
      await queryClient.invalidateQueries({ queryKey: ["registration-summary"] });

      toast.success("Data pendaftaran berhasil dihapus.");
    } catch (error) {
      // Menampilkan pesan jika penghapusan gagal
      toast.error(error.response?.data?.message || "Gagal menghapus data.");
    }
  };

  return (
    <div>
      <div className="mx-auto max-w-6xl">
        {/* Header halaman admin */}
        <div className="mb-7 rounded-xl bg-blue-950 px-6 py-8 text-white shadow-md">
          <p className="mb-2 text-sm font-medium tracking-wider text-blue-200">
            ADMINISTRATOR
          </p>

          <h1 className="text-2xl font-bold md:text-3xl">
            Data Pendaftar Mahasiswa Baru
          </h1>

          <p className="mt-2 text-sm text-blue-100">
            Kelola data pendaftaran mahasiswa baru melalui halaman ini.
          </p>
        </div>

        {summaryError && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-red-700">Ringkasan gagal dimuat. Coba muat ulang halaman.</p>}
        <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[["Total", summary?.total], ...registrationStatuses.map(({ value, label }) => [label, summary?.[value]])].map(([label, count]) => <div key={label} className="rounded-xl bg-white p-5 shadow-sm"><p className="text-sm text-gray-500">{label}</p><p className="text-2xl font-bold text-blue-950">{summaryLoading ? "..." : count ?? "-"}</p></div>)}
        </div>

        {/* Tabel seluruh data pendaftar */}
        <RegistrationTable
          onEdit={(item) => navigate(`/registrations/${item.id}/edit`)}
          onDelete={handleDelete}
          onStatus={handleStatus}
          onDocument={handleDocument}
        />

        {/* Footer halaman */}
        <footer className="py-6 text-center text-xs text-gray-500">
          Sistem Pendaftaran Mahasiswa Baru
        </footer>
      </div>
    </div>
  );
}

export default AdminPage;
