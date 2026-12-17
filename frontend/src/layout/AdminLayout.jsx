import { NavLink, Outlet } from "react-router-dom";
import LogoutButton from "../components/LogoutButton";

function AdminLayout() {
  return <div className="min-h-screen bg-slate-100">
    <header className="bg-blue-950 px-4 py-5 text-white md:px-8"><div className="mx-auto max-w-6xl"><strong>PMB · Administrator</strong></div></header>
    <div className="mx-auto max-w-6xl px-4 py-6 md:px-8">
      <nav className="mb-6 flex flex-wrap items-center gap-2 rounded-xl bg-white p-3 shadow-sm" aria-label="Navigasi admin">
        <NavLink to="/admin" end className="rounded-lg px-4 py-2 text-sm font-medium text-blue-950 hover:bg-blue-50">Dashboard & Pendaftar</NavLink>
        <div className="ml-auto"><LogoutButton /></div>
      </nav>
      <Outlet />
    </div>
  </div>;
}
export default AdminLayout;
