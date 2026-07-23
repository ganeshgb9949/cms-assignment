import { Link, Outlet, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../store/authSlice";

function AdminLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <div className="flex min-h-screen">
      <div className="w-64 bg-gray-900 text-white p-5">
        <h2 className="text-2xl font-bold mb-8">RenewCred CMS</h2>

        <nav className="space-y-4">
          <Link className="block hover:text-blue-400" to="/dashboard">
            Dashboard
          </Link>

          <Link className="block hover:text-blue-400" to="/pages">
            Pages
          </Link>

          <Link className="block hover:text-blue-400" to="/create-page">
            Create Page
          </Link>

          <button
            onClick={handleLogout}
            className="mt-8 bg-red-600 px-4 py-2 rounded"
          >
            Logout
          </button>
        </nav>
      </div>

      <div className="flex-1 p-8 bg-gray-100">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminLayout;