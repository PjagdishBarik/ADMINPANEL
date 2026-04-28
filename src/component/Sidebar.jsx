import { Link, useLocation } from "react-router-dom";

const Sidebar = ({ mobileMenuOpen, closeMobileMenu }) => {
  const location = useLocation();

  const menuItems = [
    { path: "/", label: "Dashboard", icon: "📊" },
    { path: "/jobs", label: "Jobs", icon: "💼" },
    { path: "/applications", label: "Applications", icon: "📄" },
    { path: "/crime", label: "Crime Reports", icon: "🚨" }
  ];

  return (
    <>
      {/* Overlay */}
      {mobileMenuOpen && (
        <div
          onClick={closeMobileMenu}
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed md:static z-40
          bg-blue-950 text-slate-100
          w-72 min-h-screen p-6 flex flex-col justify-between
          transform transition-transform duration-300
          ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <div>
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-1">Admin Panel</h2>
            <p className="text-sm text-slate-400">Office Management System</p>
          </div>

          <nav>
            <ul className="space-y-2">
              {menuItems.map(item => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={closeMobileMenu}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                      location.pathname === item.path
                        ? "bg-slate-700 text-white"
                        : "text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="hidden md:block mt-10 bg-slate-900 p-4 rounded-xl">
          <p className="text-sm text-slate-300 mb-3">
            Recover deleted data quickly
          </p>
          <button className="w-full bg-slate-700 py-2 rounded">
            Recover
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;