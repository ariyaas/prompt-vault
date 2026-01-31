// import { Copy, Pencil, Trash2 } from "lucide-react";
// import useAuthStore from "../../store/authStore";

// /* ---------- CARD ---------- */

// const PromptCard = ({ prompt, active, onSelect, onEdit, onDelete }) => {
// const { user } = useAuthStore();

// const canEdit =
//   user?.role === "admin" ||
//   prompt.createdBy?._id === user?.id;

//   const copyFullPrompt = () => {
//     const text = `
// Title: ${prompt.title}

// Category: ${prompt.category?.name || "-"}

// Tags: ${prompt.tags?.map(t => `#${t}`).join(" ") || "-"}

// ${prompt.content}
// `;

//     navigator.clipboard.writeText(text);
//   };

//   return (
//   <div
//     className={`p-4 border rounded-xl transition
//       ${active
//         ? "border-maroon bg-maroon/5"
//         : "border-gray-200 hover:border-maroon/40 hover:bg-gray-50"
//       }`}
//   >

//     {/* CLICKABLE BODY */}
//     <div
//       onClick={() => onSelect(prompt)}
//       className="cursor-pointer"
//     >

//       {/* HEADER */}
//       <div className="flex items-start justify-between gap-3">
//         <h3 className="text-base font-semibold text-gray-900">
//           {prompt.title}
//         </h3>

//         <button
//           onClick={(e) => {
//             e.stopPropagation();
//             copyFullPrompt();
//           }}
//           className="flex items-center gap-1 px-2 py-1 text-xs border rounded-lg hover:bg-gray-100"
//         >
//           <Copy size={14} />
//           Copy
//         </button>
//       </div>

//       {/* CATEGORY */}
//       {prompt.category && (
//         <div className="flex flex-wrap gap-2 mt-2">
//           <span className="text-xs px-2 py-1 bg-gray-100 rounded-md">
//             {prompt.category.name}
//           </span>
//         </div>
//       )}

//       {/* TAGS */}
//       {prompt.tags?.length > 0 && (
//         <div className="flex flex-wrap gap-2 mt-2">
//           {prompt.tags.map(tag => (
//             <span key={tag}
//               className="text-xs px-2 py-1 bg-maroon/10 text-maroon rounded-md">
//               #{tag}
//             </span>
//           ))}
//         </div>
//       )}

//       <p className="text-sm text-gray-600 mt-3 line-clamp-2">
//         {prompt.content}
//       </p>

//     </div>

//     {/* ACTION BUTTONS */}
//     {canEdit && (
//       <div className="flex justify-end gap-3 mt-4 text-xs">

//         <button
//           onClick={(e) => {
//             e.stopPropagation();
//             onEdit(prompt);
//           }}
//           className="flex items-center gap-1 text-blue-600 hover:underline"
//         >
//           <Pencil size={14} />
//           Edit
//         </button>

//         <button
//           onClick={(e) => {
//             e.stopPropagation();
//             onDelete(prompt._id);
//           }}
//           className="flex items-center gap-1 text-red-600 hover:underline"
//         >
//           <Trash2 size={14} />
//           Delete
//         </button>

//       </div>
//     )}

//   </div>
// );

// };

// /* ---------- LIST ---------- */

// const PromptList = ({
//   prompts,
//   selectedPrompt,
//   onSelectPrompt,
//   onEditPrompt,
//   onDeletePrompt
// }) => {
//   if (!prompts.length) {
//     return (
//       <div className="p-6 text-gray-500 text-sm">
//         No prompts found
//       </div>
//     );
//   }

//   return (
//     <div className="h-full overflow-y-auto p-4 space-y-3">
//       {prompts.map((p) => (
//         <PromptCard
//           key={p._id}
//           prompt={p}
//           active={selectedPrompt?._id === p._id}
//           onSelect={onSelectPrompt}
//           onEdit={onEditPrompt}
//           onDelete={onDeletePrompt}
//         />
//       ))}
//     </div>
//   );
// };

// export default PromptList;


import { Copy, Pencil, Trash2 } from "lucide-react";
import useAuthStore from "../../store/authStore";

/* =========================
   PROMPT CARD
========================= */

const PromptCard = ({ prompt, active, onSelect, onEdit, onDelete }) => {
  const { user } = useAuthStore();

  const canEdit =
    user?.role === "admin" ||
    prompt.createdBy?._id === user?.id;

  const copyFullPrompt = () => {
    const text = `
Title: ${prompt.title}

Category: ${prompt.category?.name || "-"}

Tags: ${prompt.tags?.map(t => `#${t}`).join(" ") || "-"}

${prompt.content}
`;
    navigator.clipboard.writeText(text);
  };

  return (
    <div
      className={`p-5 border rounded-xl transition bg-white
        ${
          active
            ? "border-maroon bg-maroon/5"
            : "border-gray-200 hover:border-maroon/40 hover:bg-gray-50"
        }`}
    >
      {/* CLICKABLE BODY */}
      <div
        onClick={() => onSelect(prompt)}
        className="cursor-pointer"
      >
        {/* HEADER */}
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-gray-900 leading-snug">
            {prompt.title}
          </h3>

          <button
            onClick={(e) => {
              e.stopPropagation();
              copyFullPrompt();
            }}
            className="flex items-center gap-1 px-2 py-1 text-xs border rounded-lg hover:bg-gray-100"
          >
            <Copy size={14} />
            Copy
          </button>
        </div>

        {/* CATEGORY */}
        {prompt.category && (
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="text-xs px-2 py-1 bg-gray-100 rounded-md">
              {prompt.category.name}
            </span>
          </div>
        )}

        {/* TAGS */}
        {prompt.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {prompt.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 bg-maroon/10 text-maroon rounded-md"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* CONTENT PREVIEW */}
        <p className="text-sm text-gray-600 mt-3 line-clamp-3">
          {prompt.content}
        </p>

        {/* FOOTER INFO */}
<div className="mt-3 flex items-center justify-between text-xs text-gray-500">
  <span>
    Created by{" "}
    <span className="font-medium text-gray-700">
      {prompt.createdBy?.username || "Unknown"}
    </span>
  </span>
</div>

      </div>

      {/* ACTION BUTTONS */}
      {canEdit && (
        <div className="flex justify-end gap-3 mt-2 text-xs">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit(prompt);
            }}
            className="flex items-center gap-1 text-blue-600 hover:underline"
          >
            <Pencil size={14} />
            Edit
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(prompt._id);
            }}
            className="flex items-center gap-1 text-red-600 hover:underline"
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

/* =========================
   PROMPT LIST
========================= */

const PromptList = ({
  prompts,
  selectedPrompt,
  onSelectPrompt,
  onEditPrompt,
  onDeletePrompt
}) => {
  if (!prompts.length) {
    return (
      <div className="p-6 text-gray-500 text-sm">
        No prompts found
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-4 space-y-4">
      
      {/* LIST HEADER */}
      <div className="flex items-center gap-2 mb-2">
        <h2 className="text-lg font-bold text-gray-900">
          All Prompts
        </h2>
        <span className="text-sm text-gray-500">
          ({prompts.length})
        </span>
      </div>

      {/* PROMPT CARDS */}
      {prompts.map((p) => (
        <PromptCard
          key={p._id}
          prompt={p}
          active={selectedPrompt?._id === p._id}
          onSelect={onSelectPrompt}
          onEdit={onEditPrompt}
          onDelete={onDeletePrompt}
        />
      ))}
    </div>
  );
};

export default PromptList;
