import useAuthStore from "../../store/authStore";
import { useNavigate } from "react-router-dom";




import { useEffect, useState } from "react";
import {
  getCategoriesAPI,
  createCategoryAPI,
  updateCategoryAPI,
  deleteCategoryAPI
} from "../../api/category.api";

import CategoryModal from "../../components/CategoryModal";

const CategoriesSidebar = ({ selectedCategory, onSelectCategory }) => {

    const { user } = useAuthStore();
const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  // const [active, setActive] = useState("all");

  const [openModal, setOpenModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const load = async () => {
    const res = await getCategoriesAPI();
    setCategories(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (name) => {
    if (editingCategory) {
      await updateCategoryAPI(editingCategory._id, { name });
    } else {
      await createCategoryAPI({ name });
    }

    setOpenModal(false);
    setEditingCategory(null);
    load();
  };

  const handleDelete = async () => {
    if (!editingCategory) return;
    await deleteCategoryAPI(editingCategory._id);
    setOpenModal(false);
    setEditingCategory(null);
    load();
  };

  return (
    <div className="h-full flex flex-col font-inter">

      <div className="px-5 py-4 border-b">
        <h2 className="text-xs font-semibold text-gray-500 uppercase">
          Categories
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1">

        <CategoryItem
          label="All Prompts"
         active={!selectedCategory}

          onClick={() => onSelectCategory(null)}

        />

        {categories.map((cat) => (
          <CategoryItem
            key={cat._id}
            label={cat.name}
active={selectedCategory === cat._id}
            onClick={() => onSelectCategory(cat._id)}

            onDoubleClick={() => {
              setEditingCategory(cat);
              setOpenModal(true);
            }}
          />
        ))}

        <button
          onClick={() => {
            setEditingCategory(null);
            setOpenModal(true);
          }}
          className="w-full mt-3 text-sm text-maroon font-medium
                     hover:underline text-left px-3 py-2"
        >
          + New Category
        </button>

    



      </div>
        {/* ADMIN BACK BUTTON */}
{user?.role === "admin" && (
  <div className="p-3 border-t">
    <button
      onClick={() => navigate("/dashboard")}
      className="w-full py-2 rounded-lg
                 bg-maroon text-white
                 text-sm font-semibold
                 hover:bg-maroon/90 transition"
    >
      ← Back to Dashboard
    </button>
  </div>
)}

      <CategoryModal
        isOpen={openModal}
        editingCategory={editingCategory}
        onClose={() => setOpenModal(false)}
        onSubmit={handleCreate}
        onDelete={handleDelete}
      />
    </div>
  );
};

const CategoryItem = ({ label, active, onClick, onDoubleClick }) => (
  <button
    onClick={onClick}
    onDoubleClick={onDoubleClick}
    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium
      ${active
        ? "bg-maroon/10 text-maroon"
        : "text-gray-700 hover:bg-gray-100"
      }`}
  >
    {label}
  </button>

  
);

export default CategoriesSidebar;
