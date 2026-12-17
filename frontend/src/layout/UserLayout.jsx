import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import LogoutButton from "../components/LogoutButton";

const links = [
  ["/dashboard", "Dashboard"],
  ["/pendaftaran", "Pendaftaran Mahasiswa"],
  ["/pendaftaran-saya", "Pendaftaran Saya"],
  ["/profil", "Profil"],
];

function UserLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-blue-950 px-4 py-4 text-white shadow-sm md:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <strong className="text-lg">PMB · Calon Mahasiswa</strong>
          <button
            type="button"
            className="rounded-lg border border-blue-300 px-3 py-2 text-sm lg:hidden"
            aria-controls="user-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Tutup menu" : "Menu"}
          </button>
          <nav
            id="user-navigation"
            aria-label="Navigasi calon mahasiswa"
            className={`${menuOpen ? "flex" : "hidden"} w-full flex-col gap-1 border-t border-blue-800 pt-3 lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-1 lg:border-0 lg:pt-0`}
          >
            {links.map(([path, label]) => (
              <NavLink
                key={path}
                to={path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? "bg-white text-blue-950" : "text-blue-100 hover:bg-blue-900 hover:text-white"}`}
              >
                {label}
              </NavLink>
            ))}
            <div className="pt-2 lg:pl-2 lg:pt-0"><LogoutButton /></div>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 md:px-8">
        <Outlet />
      </main>
    </div>
  );
}

export default UserLayout;
