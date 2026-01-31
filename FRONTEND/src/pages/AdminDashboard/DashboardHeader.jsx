import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../../store/authStore";

const DashboardHeader = () => {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  return (
<header className="bg-white border-b px-4 sm:px-6 py-4 min-h-[72px] flex items-center">
      <div className="flex items-center justify-between gap-4">

        {/* LEFT: TITLE */}
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-gray-800">
            Admin Dashboard
          </h1>
          
        </div>

        {/* RIGHT: ACTION */}
      

      </div>
    </header>
  );
};

export default DashboardHeader;
