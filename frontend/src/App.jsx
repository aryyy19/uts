import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Mengimpor halaman aplikasi
import RegistrationPage from "./pages/RegistrationPage";
import EditRegistrationPage from "./pages/EditRegistrationPage";
import LoginPage from "./pages/LoginPage";
import AdminPage from "./pages/AdminPage";
import RegisterPage from "./pages/RegisterPage";
import UserDashboardPage from "./pages/UserDashboardPage";
import MyRegistrationPage from "./pages/MyRegistrationPage";
import ProfilePage from "./pages/ProfilePage";
import UserLayout from "./layout/UserLayout";
import AdminLayout from "./layout/AdminLayout";

// Mengimpor komponen untuk melindungi halaman
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Halaman login yang dapat diakses tanpa login */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Halaman formulir pendaftaran khusus user */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route element={<ProtectedRoute allowedRoles={["user"]}><UserLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<UserDashboardPage />} />
          <Route path="/pendaftaran" element={<RegistrationPage />} />
          <Route path="/pendaftaran-saya" element={<MyRegistrationPage />} />
          <Route path="/profil" element={<ProfilePage />} />
        </Route>

        {/* Halaman pengelolaan data khusus admin */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]}><AdminLayout /></ProtectedRoute>}>
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/registrations/:id/edit" element={<EditRegistrationPage />} />
        </Route>

        {/* Halaman edit pendaftar khusus admin */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
