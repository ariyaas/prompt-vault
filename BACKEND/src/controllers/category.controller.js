import Category from "../models/Category.js";

/**
 * ADMIN: Create Category
 */
export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Category name required" });
    }

    const normalizedName = name.trim().toLowerCase();

    const exists = await Category.findOne({ name: normalizedName });
    if (exists) {
      return res.status(400).json({ message: "Category already exists" });
    }

    const category = await Category.create({
      name: normalizedName,
      createdBy: req.user.id
    });

    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: "Failed to create category" });
  }
};

/**
 * GET Categories (Admin & Editors)
 */
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find()
      .sort({ name: 1 })
      .populate("createdBy", "username");

    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch categories" });
  }
};

/**
 * ADMIN: Update Category
 */
export const updateCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Category name required" });
    }

    const normalizedName = name.trim().toLowerCase();

    const exists = await Category.findOne({
      name: normalizedName,
      _id: { $ne: req.params.id }
    });

    if (exists) {
      return res.status(400).json({ message: "Category already exists" });
    }

    const category = await Category.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    category.name = normalizedName;
    await category.save();

    res.json({ message: "Category updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to update category" });
  }
};

/**
 * ADMIN: Delete Category
 */
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    await category.deleteOne();

    res.json({ message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete category" });
  }
};
