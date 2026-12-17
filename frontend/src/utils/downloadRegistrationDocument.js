import apiClient from "./apiClient";

export async function downloadRegistrationDocument(registration) {
  const response = await apiClient.get(
    `/registrations/${registration.id}/document`,
    { responseType: "blob" },
  );

  const extension = registration.document_path.split(".").pop();
  const url = URL.createObjectURL(response.data);
  const link = document.createElement("a");
  link.href = url;
  link.download = `dokumen-pendaftaran-${registration.id}.${extension}`;
  document.body.appendChild(link);
  link.click();
  link.remove();

  // Browser perlu waktu untuk mengambil blob sebelum URL sementara dilepas.
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
