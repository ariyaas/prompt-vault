import { FileText, Folder, Users } from "lucide-react";

const StatsCards = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <StatCard
        icon={<FileText size={20} />}
        label="Total Prompts"
        value={stats.prompts}
      />

      <StatCard
        icon={<Folder size={20} />}
        label="Categories"
        value={stats.categories}
      />

      <StatCard
        icon={<Users size={20} />}
        label="Users"
        value={stats.users}
      />
    </div>
  );
};

export default StatsCards;

/* ---------------- SUB COMPONENT ---------------- */

const StatCard = ({ icon, label, value }) => {
  return (
    <div
      className="bg-white rounded-xl shadow-sm p-6
                 flex items-center gap-4
                 hover:shadow-md transition"
    >
      {/* ICON */}
      <div className="p-3 rounded-lg bg-maroon/10 text-maroon">
        {icon}
      </div>

      {/* TEXT */}
      <div>
        <p className="text-sm text-gray-500">
          {label}
        </p>
        <p className="text-2xl font-bold text-gray-800">
          {value}
        </p>
      </div>
    </div>
  );
};
