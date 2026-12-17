import { useRegistrations } from "../utils/RegistrationContext";
import { registrationStatuses } from "../utils/registrationStatus";

function RegistrationTable({ onEdit, onDelete, onStatus, onDocument }) {
  // Mengambil data pendaftaran dari context
  const { registrations, pagination, filters, setFilters, isLoading, isError } = useRegistrations();

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm md:p-8">
      <div className="mb-5 flex flex-col justify-between gap-2 border-b border-gray-200 pb-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Daftar Pendaftar</h2>

          <p className="mt-1 text-sm text-gray-500">
            Data pendaftaran yang tersimpan di database.
          </p>
        </div>

        <span className="w-fit rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-900">
          Total: {pagination?.total ?? 0} pendaftar
        </span>
      </div>

      <div className="mb-5 flex flex-wrap gap-3">
        <input aria-label="Cari pendaftar" placeholder="Cari nama atau email" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })} className="rounded-lg border border-gray-300 px-3 py-2" />
        <select aria-label="Filter status" value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value, page: 1 })} className="rounded-lg border border-gray-300 px-3 py-2"><option value="">Semua status</option>{registrationStatuses.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}</select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead className="bg-slate-100 text-gray-700">
            <tr>
              <th className="rounded-l-lg p-3">No</th>
              <th className="p-3">Nama</th>
              <th className="p-3">Email</th>
              <th className="p-3">Program Studi</th>
              <th className="p-3">Status</th>
              <th className="rounded-r-lg p-3">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  Memuat data pendaftar...
                </td>
              </tr>
            ) : isError ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-red-500">
                  Gagal mengambil data pendaftar.
                </td>
              </tr>
            ) : registrations.length > 0 ? (
              registrations.map((item, index) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-100 hover:bg-slate-50"
                >
                  <td className="p-3">{(pagination?.from || 1) + index}</td>

                  <td className="p-3 font-medium text-gray-800">
                    {item.full_name}
                  </td>

                  <td className="p-3 text-gray-600">{item.email}</td>

                  <td className="p-3 text-gray-600">
                    {item.study_program?.name || "-"}
                  </td>

                  <td className="p-3">
                    <select aria-label={`Status ${item.full_name}`} value={item.status} onChange={(e) => onStatus(item.id, e.target.value)} className="rounded-lg border border-gray-300 p-2">{registrationStatuses.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}</select>
                  </td>

                  {/* Tombol edit dan delete */}
                  <td className="p-3">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        className="rounded-md bg-blue-100 px-3 py-1.5 text-xs font-medium text-blue-800 transition hover:bg-blue-200"
                      >
                        Edit
                      </button>
                      {item.document_path && <button type="button" onClick={() => onDocument(item)} className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-blue-800">Dokumen</button>}

                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        className="rounded-md bg-red-100 px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-200"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  Belum ada data pendaftar.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {(pagination?.last_page || 1) > 1 && <div className="mt-5 flex items-center gap-3"><button disabled={filters.page <= 1} onClick={() => setFilters({ ...filters, page: filters.page - 1 })} className="rounded border px-3 py-1 disabled:opacity-50">Sebelumnya</button><span>Halaman {pagination.current_page} dari {pagination.last_page}</span><button disabled={filters.page >= pagination.last_page} onClick={() => setFilters({ ...filters, page: filters.page + 1 })} className="rounded border px-3 py-1 disabled:opacity-50">Berikutnya</button></div>}
    </section>
  );
}

export default RegistrationTable;
