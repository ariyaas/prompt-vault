import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import useAuthStore from "../store/authStore";
import {
  LayoutDashboard,
  FileText,
  Folder,
  Users,
  LogOut,
  Menu,
  X
} from "lucide-react";

const DashboardLayout = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="font-poppins min-h-screen bg-slate-50 flex">

      {/* ================= SIDEBAR ================= */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-40 w-64 bg-white border-r
          transform transition-transform duration-300
          md:static md:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        
        {/* LOGO + CLOSE (mobile) */}
        <div className="flex items-center justify-between px-6 py-5 border-b md:border-0">
          <span className="text-xl font-extrabold text-maroon tracking-wide">
             PROMPT VAULT
          </span>
          <button
            onClick={() => setOpen(false)}
            className="md:hidden text-gray-600"
          >
            <X />
          </button>
        </div>

        {/* NAV LINKS */}
        <nav className="flex-1 px-3 py-4 space-y-1">

          {user?.role === "admin" && (
            <SidebarLink
              to="/dashboard"
              icon={<LayoutDashboard size={18} />}
              label="Dashboard"
              onClick={() => setOpen(false)}
            />
          )}

          <SidebarLink
            to="/prompts"
            icon={<FileText size={18} />}
            label="Prompts"
            onClick={() => setOpen(false)}
          />

          {user?.role === "admin" && (
            <>
              <SidebarLink
                to="/categories"
                icon={<Folder size={18} />}
                label="Categories"
                onClick={() => setOpen(false)}
              />

              <SidebarLink
                to="/users"
                icon={<Users size={18} />}
                label="Users"
                onClick={() => setOpen(false)}
              />
            </>
          )}
        </nav>

        {/* LOGOUT */}
        <div className="p-4 border-t">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-2 text-sm
                       text-gray-700 rounded-lg
                       hover:bg-red-50 hover:text-red-600
                       transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* ================= MAIN ================= */}
     <div className="flex-1 flex flex-col w-full min-w-0">

        {/* TOP BAR */}
        <header className="h-16 bg-white border-b flex items-center px-4 sm:px-6">
          <button
            onClick={() => setOpen(true)}
            className="md:hidden mr-3 text-gray-700"
          >
            <Menu />
          </button>

          <div className="font-semibold text-gray-700">
            Welcome,{" "}
            <span className="text-maroon">
              {user?.username}
            </span>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 w-full min-w-0 p-4 sm:p-6">

          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

/* ================= SIDEBAR LINK ================= */

const SidebarLink = ({ to, icon, label, onClick }) => {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium
         transition-all
         ${
           isActive
             ? "bg-maroon text-white"
             : "text-gray-700 hover:bg-maroon/10 hover:pl-5"
         }`
      }
    >
      {icon}
      {label}
    </NavLink>
  );
};
