import { Copy } from "lucide-react";

const PromptViewer = ({ prompt, onTagClick }) => {
  if (!prompt) {
    return (
      <div className="h-full flex items-center justify-center text-gray-400">
        Select a prompt to view
      </div>
    );
  }

  const handleCopy = () => {
    const text = `
${prompt.title}

Category: ${prompt.category?.name}

${prompt.tags?.map(t => `#${t}`).join(" ") || ""}

${prompt.content}
`;

    navigator.clipboard.writeText(text);
  };

  return (
    <div className="h-full flex flex-col p-6 font-body">

      {/* TITLE */}
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        {prompt.title}
      </h1>

      {/* META */}
      <p className="text-sm text-gray-500 mb-3">
        Category: {prompt.category?.name} • Created by {prompt.createdBy?.username}
      </p>

      {/* TAGS */}
      {prompt.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {prompt.tags.map(tag => (
            <button
              key={tag}
              onClick={() => onTagClick?.(tag)}
              className="text-xs px-2 py-1 rounded-md
                         bg-maroon/10 text-maroon
                         hover:bg-maroon/20 transition"
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      {/* CONTENT */}
      <div className="flex-1 overflow-y-auto whitespace-pre-wrap
                      text-gray-700 leading-relaxed text-sm">
        {prompt.content}
      </div>

      {/* FOOTER */}
      <div className="pt-4 border-t flex justify-end">
        <button
          onClick={handleCopy}
          className="flex items-center gap-2
                     px-4 py-2 rounded-lg
                     bg-maroon text-white text-sm
                     hover:bg-maroon/90 transition"
        >
          <Copy size={16} />
          Copy Full Prompt
        </button>
      </div>
    </div>
  );
};

export default PromptViewer;
