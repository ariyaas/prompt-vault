import { useEffect, useState } from "react";
import { X, Trash2 } from "lucide-react";

const CategoryModal = ({
  isOpen,
  onClose,
  onSubmit,
  onDelete,
  editingCategory
}) => {
  const [name, setName] = useState("");

  useEffect(() => {
    setName(editingCategory?.name || "");
  }, [editingCategory, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!name.trim()) return;
    onSubmit(name);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl font-poppins">

        {/* HEADER */}
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="text-lg font-semibold text-gray-800">
            {editingCategory ? "Edit Category" : "New Category"}
          </h2>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <X size={18} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-5 space-y-4">

          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Category name"
            className="w-full px-4 py-3 border rounded-xl
                       focus:outline-none focus:ring-2
                       focus:ring-maroon/30"
          />

          <div className="flex gap-3">

            {editingCategory && (
              <button
                onClick={onDelete}
                className="flex items-center gap-2
                           text-red-600 hover:text-red-800"
              >
                <Trash2 size={16} />
                Delete
              </button>
            )}

            <div className="ml-auto flex gap-3">

              <button
                onClick={onClose}
                className="px-4 py-2 border rounded-xl"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-maroon text-white rounded-xl"
              >
                {editingCategory ? "Update" : "Create"}
              </button>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CategoryModal;
