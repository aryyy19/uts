import { useAuth } from "../utils/AuthContext";
function ProfilePage() {
  const { user } = useAuth();
  return <section className="rounded-xl bg-white p-6 shadow-sm"><h1 className="text-2xl font-bold text-blue-950">Profil Akun</h1><p className="mt-5"><strong>Nama:</strong> {user.name}</p><p className="mt-2"><strong>Email:</strong> {user.email}</p></section>;
}
export default ProfilePage;
