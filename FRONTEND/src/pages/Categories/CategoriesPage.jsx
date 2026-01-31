import { useEffect, useState } from "react";
import {
  getCategoriesAPI,
  createCategoryAPI,
  updateCategoryAPI,
  deleteCategoryAPI
} from "../../api/category.api";

import { Pencil, Trash2, Plus } from "lucide-react";

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    const res = await getCategoriesAPI();
    setCategories(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async () => {
    if (!name.trim()) return;

    try {
      setLoading(true);

      if (editing) {
        await updateCategoryAPI(editing, { name });
      } else {
        await createCategoryAPI({ name });
      }

      setName("");
      setEditing(null);
      load();
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete category?")) return;
    await deleteCategoryAPI(id);
    load();
  };

  const startEdit = (cat) => {
    setName(cat.name);
    setEditing(cat._id);
  };

  return (
<div className="min-h-screen w-full lg:max-w-3xl lg:mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">

    {/* HEADER */}
    <div>
      <h1 className="font-montserrat text-xl sm:text-2xl font-bold text-gray-800">
        Manage Categories
      </h1>
      <p className="text-xs sm:text-sm text-gray-500 mt-1">
        Create and organize prompt categories
      </p>
    </div>

    {/* FORM CARD */}
    <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-6">

      <div className="flex flex-col sm:flex-row gap-3">

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Category name"
          className="flex-1 px-4 py-2.5 sm:py-3 border rounded-lg
                     focus:ring-2 focus:ring-maroon/30
                     outline-none text-sm"
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="flex items-center justify-center gap-2
                     px-4 sm:px-5 py-2.5 sm:py-3
                     rounded-lg
                     bg-maroon text-white
                     text-xs sm:text-sm font-semibold
                     hover:bg-maroon/90 transition"
        >
          <Plus size={16} />
          {editing ? "Update" : "Add"}
        </button>

      </div>

    </div>

    {/* LIST CARD */}
    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">

      {categories.length === 0 && (
        <p className="p-6 text-sm text-gray-500 text-center">
          No categories yet
        </p>
      )}

      {categories.map(cat => (
        <div
          key={cat._id}
          className="flex items-center justify-between
                     px-4 sm:px-6 py-3 sm:py-4
                     border-b last:border-none
                     hover:bg-gray-50 transition"
        >
          <span className="font-medium text-gray-800 text-sm truncate max-w-[60%]">
            {cat.name}
          </span>

          <div className="flex items-center gap-3 sm:gap-4">

            <button
              onClick={() => startEdit(cat)}
              className="flex items-center gap-1
                         text-xs sm:text-sm text-blue-600
                         hover:text-blue-800 transition"
            >
              <Pencil size={16} />
              <span className="hidden sm:inline">Edit</span>
            </button>

            <button
              onClick={() => handleDelete(cat._id)}
              className="flex items-center gap-1
                         text-xs sm:text-sm text-red-600
                         hover:text-red-800 transition"
            >
              <Trash2 size={16} />
              <span className="hidden sm:inline">Delete</span>
            </button>

          </div>
        </div>
      ))}

    </div>

  </div>
);

};

export default CategoriesPage;
