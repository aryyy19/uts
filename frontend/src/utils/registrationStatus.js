// Nilai `value` mengikuti enum status pada database registrations.
export const registrationStatuses = [
  {
    value: "pending",
    label: "Pending",
    description: "Pendaftaran Anda sedang ditinjau.",
    className: "bg-amber-100 text-amber-800",
  },
  {
    value: "accepted",
    label: "Diterima",
    description: "Pendaftaran Anda diterima.",
    className: "bg-green-100 text-green-800",
  },
  {
    value: "rejected",
    label: "Ditolak",
    description: "Pendaftaran Anda ditolak.",
    className: "bg-red-100 text-red-800",
  },
];

export function getRegistrationStatus(value) {
  return registrationStatuses.find((status) => status.value === value) ?? {
    value,
    label: value || "Tidak diketahui",
    description: "Status pendaftaran belum tersedia.",
    className: "bg-gray-100 text-gray-700",
  };
}
