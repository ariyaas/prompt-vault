import { Plus, FileText, Folder, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        Quick Actions
      </h2>

      {/* ACTION GRID – SAME FEEL AS STATS */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

  <ActionCard
    icon={<FileText size={20} />}
    label="Add Prompt"
    description="Create a new prompt"
    onClick={() => navigate("/prompts?create=1")}
  />

  <ActionCard
    icon={<Folder size={20} />}
    label="Add Category"
    description="Organize prompts"
    onClick={() => navigate("/categories")}
  />

  <ActionCard
    icon={<Users size={20} />}
    label="Add User"
    description="Create editor account"
    onClick={() => navigate("/users")}
  />

</div>

    </div>
  );
};

export default QuickActions;

/* ---------------- SUB COMPONENT ---------------- */

const ActionCard = ({ icon, label, description, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="group flex items-center gap-4
                 w-full p-4 rounded-xl border
                 hover:border-maroon hover:bg-maroon/5
                 transition text-left"
    >
      {/* ICON */}
      <div className="p-3 rounded-lg bg-maroon/10 text-maroon
                      group-hover:bg-maroon group-hover:text-white
                      transition">
        {icon}
      </div>

      {/* TEXT */}
      <div>
      <p className="font-medium text-sm sm:text-base text-gray-800">

          {label}
        </p>
        <p className="text-sm text-gray-400">
          {description}
        </p>
      </div>
    </button>
  );
};
