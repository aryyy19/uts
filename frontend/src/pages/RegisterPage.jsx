import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../utils/AuthContext";

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", password_confirmation: "" });
  const [isSubmitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (form.password.length < 8 || form.password !== form.password_confirmation) {
      toast.error("Password minimal 8 karakter dan konfirmasi harus sama.");
      return;
    }
    setSubmitting(true);
    try {
      await register(form);
      toast.success("Akun berhasil dibuat. Silakan login.");
      navigate("/login");
    } catch (error) {
      const errors = error.response?.data?.errors;
      toast.error(errors ? Object.values(errors)[0][0] : error.response?.data?.message || "Registrasi gagal.");
    } finally {
      setSubmitting(false);
    }
  };

  return <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8">
    <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-md">
      <h1 className="text-2xl font-bold text-blue-950">Daftar Akun Calon Mahasiswa</h1>
      <p className="mt-2 text-sm text-gray-500">Buat akun untuk memulai pendaftaran.</p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        {[["name", "Nama", "text"], ["email", "Email", "email"], ["password", "Password", "password"], ["password_confirmation", "Konfirmasi Password", "password"]].map(([key, label, type]) =>
          <label key={key} className="block text-sm font-medium text-gray-700">{label}
            <input type={type} value={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} required minLength={type === "password" ? 8 : undefined} className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-800" />
          </label>
        )}
        <button disabled={isSubmitting} className="w-full rounded-lg bg-blue-950 py-3 font-semibold text-white disabled:opacity-60">{isSubmitting ? "Mendaftarkan..." : "Buat Akun"}</button>
      </form>
      <p className="mt-5 text-center text-sm">Sudah punya akun? <Link to="/login" className="font-semibold text-blue-800">Login</Link></p>
    </div>
  </div>;
}

export default RegisterPage;
