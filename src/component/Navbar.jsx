import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ toggleMobileMenu }) => {

  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <div className="bg-white shadow-lg p-3 sm:p-4 flex justify-between items-center border-b border-gray-200">

      {/* LEFT */}
      <div className="flex items-center gap-3">

        {/* Mobile Menu */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden p-2 bg-gray-100 rounded-lg"
        >
          ☰
        </button>

        <div>
          <h1 className="text-lg sm:text-2xl font-bold text-gray-800">
            Admin Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-gray-500">
            CRCCF, Administrator
          </p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3 sm:gap-4">

        {/* Notification */}
        <div className="relative">
          <button className="p-2 bg-gray-100 rounded-full">
            🔔
          </button>
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
            5
          </span>
        </div>

        {/* Auth Button */}
        {user ? (
          <button
            onClick={() => {logout();navigate("/login");}}
            className="bg-red-500 hover:bg-red-600 text-white px-3 sm:px-4 py-1 sm:py-2 rounded-lg text-sm"
          >
            Logout
          </button>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-500 hover:bg-blue-600 text-white px-3 sm:px-4 py-1 sm:py-2 rounded-lg text-sm"
          >
            Login
          </button>
        )}

        {/* User Info */}
        {user && (
          <div className="hidden sm:flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full text-white flex items-center justify-center">
              A
            </div>
            <div>
              <p className="text-sm font-semibold">Admin</p>
              <p className="text-xs text-gray-500">{user.email}</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Navbar;