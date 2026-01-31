import { useNavigate } from "react-router-dom";
import { Edit, Trash2 } from "lucide-react";
import useAuthStore from "../../store/authStore";
import { deletePromptAPI } from "../../api/prompt.api";

const RecentPrompts = ({ prompts = [], onRefresh }) => {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this prompt?")) return;
    try {
      await deletePromptAPI(id);
      onRefresh?.();
    } catch (e) {
      alert("Failed to delete prompt");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
<h2 className="text-base sm:text-lg font-semibold text-gray-800">
          Recent Prompts
        </h2>
        <button
          onClick={() => navigate("/prompts")}
          className="text-sm text-maroon hover:underline"
        >
          View all
        </button>
      </div>

      {/* EMPTY STATE */}
      {prompts.length === 0 ? (
        <p className="text-sm text-gray-500">
          No prompts created yet
        </p>
      ) : (
        <div className="space-y-3">
          {prompts.map((p) => {
            const isAdmin = user?.role === "admin";
            const isOwner = p.createdBy?._id === user?.id;

            return (
              <div
                key={p._id}
                className="flex items-center justify-between
                           p-4 rounded-lg border
                           hover:bg-gray-50 transition"
              >
                {/* LEFT */}
                <div
                  className="cursor-pointer "
                  onClick={() => navigate(`/prompts?id=${p._id}`)}
                >
                  <p className="font-medium text-gray-800">
                    {p.title}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Category: {p.category?.name} •
                    Created by {p.createdBy?.username}
                  </p>
                </div>

                {/* RIGHT */}
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 hidden sm:block">
                    {new Date(p.updatedAt).toLocaleDateString()}
                  </span>

                  {(isAdmin || isOwner) && (
                    <button
                      onClick={() => navigate(`/prompts?id=${p._id}`)}
                      className="text-blue-600 hover:text-blue-800"
                      title="Edit"
                    >
                      <Edit size={16} />
                    </button>
                  )}

                  {isAdmin && (
                    <button
                      onClick={() => handleDelete(p._id)}
                      className="text-red-600 hover:text-red-800"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RecentPrompts;
