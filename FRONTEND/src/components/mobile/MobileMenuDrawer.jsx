import { X, LogOut, LayoutDashboard } from "lucide-react";
import useAuthStore from "../../store/authStore";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const MobileMenuDrawer = ({ open, onClose }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const [mounted, setMounted] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (open) {
      // 1️⃣ Mount first (off-screen)
      setMounted(true);

      // 2️⃣ Force next paint before animating
      setTimeout(() => {
        setAnimate(true);
      }, 10);
    } else {
      // 3️⃣ Animate out
      setAnimate(false);

      // 4️⃣ Unmount after animation
      const timer = setTimeout(() => {
        setMounted(false);
      }, 300);

      return () => clearTimeout(timer);
    }
  }, [open]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">

      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`
          absolute inset-0 bg-black/40
          transition-opacity duration-300
          ${animate ? "opacity-100" : "opacity-0"}
        `}
      />

      {/* Drawer */}
      <div
        className={`
          absolute right-0 top-0 h-full w-72 bg-white shadow-xl flex flex-col
          transform transition-transform duration-300 ease-out
          ${animate ? "translate-x-0" : "translate-x-full"}
        `}
        style={{ willChange: "transform" }}
      >

        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <span className="font-bold text-maroon">Menu</span>
          <button onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 p-4 space-y-3">

          {user?.role === "admin" && (
            <button
              onClick={() => {
                navigate("/dashboard");
                onClose();
              }}
              className="w-full flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 text-left"
            >
              <LayoutDashboard size={18} />
              Back to Dashboard
            </button>
          )}

          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 text-left"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>
      </div>
    </div>
  );
};

export default MobileMenuDrawer;
