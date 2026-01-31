import { X } from "lucide-react";

const FilterBar = ({ selectedCategory, selectedTag, onClear }) => {
  const hasFilter = selectedCategory || selectedTag;

  return (
    <div className="bg-white border-b px-6 py-3 flex gap-3 items-center">

      <span className="text-sm text-gray-500">Filters:</span>

      {selectedCategory && <Chip label="Category active" />}
      {selectedTag && <Chip label={`Tag: ${selectedTag}`} />}

      {!hasFilter && (
        <span className="text-sm text-gray-400">No filters</span>
      )}

      {hasFilter && (
        <button
          onClick={onClear}
          className="ml-auto flex items-center gap-1 text-sm text-red-600 hover:underline"
        >
          <X size={14} />
          Clear
        </button>
      )}
    </div>
  );
};

export default FilterBar;

const Chip = ({ label }) => (
  <span className="px-3 py-1 text-xs rounded-full bg-maroon/10 text-maroon font-medium">
    {label}
  </span>
);
