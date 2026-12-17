import { createContext, useContext, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

// Menghubungkan RegistrationContext dengan Axios
import apiClient from "./apiClient.js";

// Mengambil informasi pengguna yang sedang login
import { useAuth } from "./AuthContext";

// Membuat context khusus pendaftaran
const RegistrationContext = createContext();

// Provider untuk menyediakan data pendaftaran
export const RegistrationProvider = ({ children }) => {
  const queryClient = useQueryClient();

  // Mengambil informasi pengguna yang sedang login
  const { user } = useAuth();
  const [filters, setFilters] = useState({ search: "", status: "", page: 1 });

  // Mengambil data pendaftaran khusus admin
  const {
    data: registrationData,
    isLoading,
    isError,
  } = useQuery({
    // Memisahkan cache data berdasarkan role pengguna
    queryKey: ["registrations", user?.id, filters],

    // Mengambil data pendaftar dari Laravel API
    queryFn: async () => {
      const res = await apiClient.get("/registrations", { params: filters });
      return res.data;
    },

    // Request hanya dijalankan ketika admin login
    enabled: user?.role === "admin",
  });

  const { data: myRegistration, isLoading: isMineLoading, isError: isMineError } = useQuery({
    queryKey: ["my-registration", user?.id],
    queryFn: async () => (await apiClient.get("/my-registration")).data.data,
    enabled: user?.role === "user",
    refetchInterval: 30_000,
  });

  // Mengambil data pendaftar berdasarkan ID
  const getRegistrationById = async (id) => {
    const res = await apiClient.get(`/registrations/${id}`);
    return res.data.data;
  };

  // Menambahkan data pendaftaran
  const addRegistration = async (formData) => {
    const res = await apiClient.post("/registrations", formData);

    // Memperbarui data pendaftaran setelah penambahan
    await queryClient.invalidateQueries({
      queryKey: ["registrations"],
    });
    await queryClient.invalidateQueries({ queryKey: ["my-registration"] });

    return res.data;
  };

  // Memperbarui data pendaftaran
  const updateRegistration = async ({ id, data }) => {
    const res = data instanceof FormData
      ? await apiClient.post(`/registrations/${id}`, data)
      : await apiClient.put(`/registrations/${id}`, data);

    // Memperbarui data pendaftaran setelah update
    await queryClient.invalidateQueries({
      queryKey: ["registrations"],
    });

    return res.data;
  };

  // Menghapus data pendaftaran
  const deleteRegistration = async (id) => {
    const res = await apiClient.delete(`/registrations/${id}`);

    // Memperbarui data pendaftaran setelah delete
    await queryClient.invalidateQueries({
      queryKey: ["registrations"],
    });

    return res.data;
  };

  // Menyediakan data dan fungsi CRUD pendaftaran
  return (
    <RegistrationContext.Provider
      value={{
        registrations: registrationData?.data || [],
        filters,
        setFilters,
        myRegistration,
        isMineLoading,
        isMineError,
        pagination: registrationData,
        isLoading,
        isError,
        getRegistrationById,
        addRegistration,
        updateRegistration,
        deleteRegistration,
      }}
    >
      {children}
    </RegistrationContext.Provider>
  );
};

// Hook untuk menggunakan RegistrationContext
export const useRegistrations = () => {
  return useContext(RegistrationContext);
};
