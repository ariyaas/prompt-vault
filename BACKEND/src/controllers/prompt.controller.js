import Prompt from "../models/Prompt.js";
import Category from "../models/Category.js";

/**
 * CREATE PROMPT (Admin & Editor)
 */

export const createPrompt = async (req, res) => {
  try {
    const { title, content, category, tags = [], notes } = req.body;

    if (!title || !content || !category) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(400).json({ message: "Invalid category" });
    }

    const prompt = await Prompt.create({
      title: title.trim(),
      content,
      category,
      tags: tags.map(t => t.trim().toLowerCase()),
      notes,
      createdBy: req.user.id,
      updatedBy: req.user.id
    });

    res.status(201).json(prompt);
  } catch (error) {
    res.status(500).json({ message: "Failed to create prompt" });
  }
};

/**
 * GET PROMPTS (LIST + SEARCH + FILTER)
 */

// export const getPrompts = async (req, res) => {
//   try {
//     const { search, category, tag } = req.query;

//     const filter = {};

//     if (category) filter.category = category;
//     if (tag) filter.tags = tag.toLowerCase();

//     if (search) {
//   filter.$or = [
//     { title: { $regex: search, $options: "i" } },
//     { content: { $regex: search, $options: "i" } },
//     { tags:  { $regex: search, $options: "i" } } 
//   ];
// }


//     const prompts = await Prompt.find(filter)
//       .populate("category", "name")
//       .populate("createdBy", "username")
//       .populate("updatedBy", "username")
//       .sort({ updatedAt: -1 });

//     res.json(prompts);
//   } catch (error) {
//     res.status(500).json({ message: "Failed to fetch prompts" });
//   }
// };


export const getPrompts = async (req, res) => {
  try {
    const { search, category, tag } = req.query;

    const andFilters = [];

    // CATEGORY FILTER
    if (category && category !== "all") {
      andFilters.push({ category });
    }

    // TAG FILTER
    if (tag) {
      andFilters.push({ tags: tag.toLowerCase() });
    }

    // SEARCH FILTER
    if (search) {
      const matchingCategories = await Category.find({
        name: { $regex: search, $options: "i" }
      }).select("_id");

      const categoryIds = matchingCategories.map(c => c._id);

      andFilters.push({
        $or: [
          { title: { $regex: search, $options: "i" } },
          { content: { $regex: search, $options: "i" } },
          { tags: { $regex: search, $options: "i" } },
          { category: { $in: categoryIds } }
        ]
      });
    }

    const filter = andFilters.length ? { $and: andFilters } : {};

    const prompts = await Prompt.find(filter)
      .populate("category", "name")
      .populate("createdBy", "username")
      .populate("updatedBy", "username")
      .sort({ updatedAt: -1 });

    res.json(prompts);

  } catch (error) {
    res.status(500).json({ message: "Failed to fetch prompts" });
  }
};


/**
 * GET SINGLE PROMPT
 */
export const getPromptById = async (req, res) => {
  try {
    const prompt = await Prompt.findById(req.params.id)
      .populate("category", "name")
      .populate("createdBy", "username")
      .populate("updatedBy", "username");

    if (!prompt) {
      return res.status(404).json({ message: "Prompt not found" });
    }

    res.json(prompt);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch prompt" });
  }
};

/**
 * UPDATE PROMPT (Admin or Owner)
 */
export const updatePrompt = async (req, res) => {
  try {
    const prompt = await Prompt.findById(req.params.id);
    if (!prompt) {
      return res.status(404).json({ message: "Prompt not found" });
    }

    if (
      req.user.role === "editor" &&
      prompt.createdBy.toString() !== req.user.id
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    const { title, content, category, tags, notes } = req.body;

    if (title?.trim()) prompt.title = title.trim();
    if (content?.trim()) prompt.content = content;

    if (category) {
      const categoryExists = await Category.findById(category);
      if (!categoryExists) {
        return res.status(400).json({ message: "Invalid category" });
      }
      prompt.category = category;
    }

    if (tags) prompt.tags = tags.map(t => t.trim().toLowerCase());
    if (notes !== undefined) prompt.notes = notes;

    prompt.updatedBy = req.user.id;
    await prompt.save();

    res.json({ message: "Prompt updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to update prompt" });
  }
};

/**
 * DELETE PROMPT (Admin ONLY)
 */export const deletePrompt = async (req, res) => {
  try {
    const prompt = await Prompt.findById(req.params.id);

    if (!prompt) {
      return res.status(404).json({ message: "Prompt not found" });
    }

    const ownerId = prompt.createdBy._id
      ? prompt.createdBy._id.toString()
      : prompt.createdBy.toString();

    if (
      req.user.role !== "admin" &&
      ownerId !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await prompt.deleteOne();
    res.json({ message: "Prompt deleted successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete prompt" });
  }
};
