import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  Folder,
  Users,
  Plus
} from "lucide-react";
import RecentPrompts from "./RecentPrompts";
import UserSummary from "./UserSummary";



import DashboardHeader from "./DashboardHeader";
import StatsCards from "./StatsCards";
import QuickActions from "./QuickActions";
import { getPromptsAPI } from "../../api/prompt.api";
import { getUsersAPI } from "../../api/user.api";
import { getCategoriesAPI } from "../../api/category.api";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    prompts: 0,
    categories: 0,
    users: 0
  });

  const [recentPrompts, setRecentPrompts] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [promptsRes, usersRes, categoriesRes] = await Promise.all([
          getPromptsAPI(),
          getUsersAPI(),
          getCategoriesAPI()
        ]);

        setStats({
          prompts: promptsRes.data.length,
          users: usersRes.data.length,
          categories: categoriesRes.data.length
        });

        setRecentPrompts(promptsRes.data.slice(0, 3));
      } catch (err) {
        console.error("Dashboard load failed");
      }
    };

    loadData();
  }, []);

  return (
  <div className=" font-poppins p-4 sm:p-6 lg:p-8 space-y-8">
      <DashboardHeader />
<StatsCards stats={stats} />
    <QuickActions />
      <RecentPrompts
  prompts={recentPrompts}
  onRefresh={() => {
    // re-fetch dashboard data
  }}
/>
<UserSummary />
    
     
    </div>
  );
};

/* ---------- SMALL COMPONENTS ---------- */

const StatCard = ({ icon, label, value }) => (
  <div className="bg-white rounded-xl shadow-sm p-6 flex items-center gap-4">
    <div className="p-3 rounded-lg bg-maroon/10 text-maroon">
      {icon}
    </div>
    <div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  </div>
);

const QuickButton = ({ icon, label, onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center gap-2 px-4 py-2
               bg-maroon text-white text-sm font-medium
               rounded-lg hover:bg-maroon/90 transition"
  >
    {icon}
    {label}
  </button>
);

export default AdminDashboard;
