

import { useEffect, useState } from "react";
import { X, Trash2 } from "lucide-react";

import {
  createPromptAPI,
  updatePromptAPI,
  deletePromptAPI
} from "../../api/prompt.api";

import { getCategoriesAPI } from "../../api/category.api";

const PromptModal = ({
  isOpen,
  onClose,
  editingPrompt,
  onSuccess
}) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [tagsInput, setTagsInput] = useState(""); // 👈 NEW
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      const res = await getCategoriesAPI();
      setCategories(res.data);
    };
    load();
  }, []);

  useEffect(() => {
    if (editingPrompt) {
      setTitle(editingPrompt.title);
      setContent(editingPrompt.content);
      setCategory(editingPrompt.category?._id || "");
      setTagsInput(editingPrompt.tags?.join(", ") || "");
    } else {
      setTitle("");
      setContent("");
      setCategory("");
      setTagsInput("");
    }
  }, [editingPrompt, isOpen]);

  if (!isOpen) return null;

  const parseTags = () =>
    tagsInput
      .split(",")
      .map(t => t.trim())
      .filter(Boolean);

  const handleSave = async () => {
    if (!title.trim() || !content.trim() || !category) return;

    try {
      setLoading(true);

      const payload = {
        title,
        content,
        category,
        tags: parseTags()
      };

      if (editingPrompt) {
        await updatePromptAPI(editingPrompt._id, payload);
      } else {
        await createPromptAPI(payload);
      }

      onSuccess();
      onClose();
    } catch {
      alert("Failed to save prompt");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!editingPrompt) return;
    if (!confirm("Delete this prompt?")) return;

    await deletePromptAPI(editingPrompt._id);
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4 font-poppins">

      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl">

        {/* HEADER */}
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="text-lg font-semibold">
            {editingPrompt ? "Edit Prompt" : "New Prompt"}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X size={18} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-4">

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Prompt title"
            className="w-full px-4 py-3 border rounded-xl"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-3 border rounded-xl"
          >
            <option value="">Select category</option>
            {categories.map(cat => (
              <option key={cat._id} value={cat._id}>
                {cat.name}
              </option>
            ))}
          </select>

          {/* TAG INPUT */}
          <input
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            placeholder="Tags (comma separated) — email, marketing"
            className="w-full px-4 py-3 border rounded-xl"
          />

          <textarea
            rows={8}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your prompt..."
            className="w-full px-4 py-3 border rounded-xl"
          />
        </div>

        {/* FOOTER */}
        <div className="flex justify-between items-center p-5 border-t">

          {editingPrompt ? (
            <button
              onClick={handleDelete}
              className="flex items-center gap-2 text-red-600"
            >
              <Trash2 size={16} /> Delete
            </button>
          ) : <div />}

          <div className="flex gap-3">
            <button onClick={onClose} className="px-4 py-2 border rounded-lg">
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="px-6 py-2 bg-maroon text-white rounded-lg"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PromptModal;
