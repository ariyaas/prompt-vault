import { useEffect, useState } from "react";
import { Users, UserCheck, UserX } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getUsersAPI } from "../../api/user.api";

const UserSummary = () => {
  const navigate = useNavigate();
  const [summary, setSummary] = useState({
    total: 0,
    active: 0,
    disabled: 0
  });

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const res = await getUsersAPI();
        const users = res.data || [];

        const active = users.filter(u => u.active).length;
        const disabled = users.filter(u => !u.active).length;

        setSummary({
          total: users.length,
          active,
          disabled
        });
      } catch (err) {
        console.error("Failed to load users");
      }
    };

    loadUsers();
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
<h2 className="text-base sm:text-lg font-semibold text-gray-800">
          Users Overview
        </h2>
        <button
          onClick={() => navigate("/users")}
          className="text-sm text-maroon hover:underline"
        >
          Manage
        </button>
      </div>

      {/* SUMMARY LIST */}
      <div className="space-y-4">
        <SummaryRow
          icon={<Users size={18} />}
          label="Total Users"
          value={summary.total}
        />

        <SummaryRow
          icon={<UserCheck size={18} />}
          label="Active Users"
          value={summary.active}
          iconColor="text-green-600"
        />

        <SummaryRow
          icon={<UserX size={18} />}
          label="Disabled Users"
          value={summary.disabled}
          iconColor="text-red-600"
        />
      </div>
    </div>
  );
};

export default UserSummary;

/* ---------------- SUB COMPONENT ---------------- */

const SummaryRow = ({ icon, label, value, iconColor = "text-maroon" }) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg bg-gray-100 ${iconColor}`}>
          {icon}
        </div>
        <span className="text-sm text-gray-700">
          {label}
        </span>
      </div>

      <span className="text-lg font-semibold text-gray-800">
        {value}
      </span>
    </div>
  );
};
