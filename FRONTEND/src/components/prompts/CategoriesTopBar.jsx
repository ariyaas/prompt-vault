import { useEffect, useState } from "react";
import useAuthStore from "../../store/authStore";
import {
  getCategoriesAPI,
  createCategoryAPI,
  updateCategoryAPI,
  deleteCategoryAPI
} from "../../api/category.api";

import CategoryModal from "../../components/CategoryModal";

const CategoriesTopBar = ({ selectedCategory, onSelectCategory }) => {
  const { user } = useAuthStore();

  const [categories, setCategories] = useState([]);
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
    <>
      {/* MOBILE + TABLET ONLY */}
      <div className="lg:hidden bg-white border-b px-4 py-3 overflow-x-auto">

        <div className="flex gap-2 min-w-max">

          <Chip
            label="All"
            active={!selectedCategory}
            onClick={() => onSelectCategory(null)}
          />

          {categories.map((cat) => (
            <Chip
              key={cat._id}
              label={cat.name}
              active={selectedCategory === cat._id}
              onClick={() => onSelectCategory(cat._id)}
              onDoubleClick={() => {
                if (user?.role === "admin") {
                  setEditingCategory(cat);
                  setOpenModal(true);
                }
              }}
            />
          ))}

          {/* ADMIN ONLY ADD */}
          {user?.role === "admin" && (
            <button
              onClick={() => {
                setEditingCategory(null);
                setOpenModal(true);
              }}
              className="px-3 py-1 rounded-full text-xs font-semibold
                         bg-maroon text-white whitespace-nowrap"
            >
              + Add
            </button>
          )}

        </div>
      </div>

      <CategoryModal
        isOpen={openModal}
        editingCategory={editingCategory}
        onClose={() => setOpenModal(false)}
        onSubmit={handleCreate}
        onDelete={handleDelete}
      />
    </>
  );
};

export default CategoriesTopBar;

/* ---------- CHIP ---------- */

const Chip = ({ label, active, onClick, onDoubleClick }) => (
  <button
    onClick={onClick}
    onDoubleClick={onDoubleClick}
    className={`
      px-3 py-1 rounded-full text-xs font-semibold
      whitespace-nowrap transition
      ${active
        ? "bg-maroon text-white"
        : "bg-gray-100 text-gray-700 hover:bg-gray-200"}
    `}
  >
    {label}
  </button>
);
