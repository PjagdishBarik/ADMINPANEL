import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: "/", label: "Dashboard", icon: "📊" },
    { path: "/jobs", label: "Jobs", icon: "💼" },
    { path: "/applications", label: "Applications", icon: "📄" },
    { path: "/crime", label: "Crime Reports", icon: "🚨" }
  ];

  return (
    <div className="bg-blue-950 text-slate-100 w-72 min-h-screen p-6 flex flex-col justify-between">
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
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    location.pathname === item.path
                      ? "bg-slate-700 text-white shadow-inner"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-10 bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-inner transition-transform duration-300 transform hover:scale-105 hover:border-slate-600 hover:shadow-2xl">
        <h3 className="text-sm uppercase tracking-wide text-slate-400 mb-3">Recovery</h3>
        <p className="text-sm text-slate-300 leading-relaxed mb-4">
          Restore recently deleted reports and recover lost entries quickly.
        </p>
        <button className="w-full bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-xl font-semibold transition-colors duration-200">
          Recover Deleted Data
        </button>
      </div>
    </div>
  );
};

export default Sidebar;