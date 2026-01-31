// import { Search, Plus, LogOut } from "lucide-react";
// import useAuthStore from "../../store/authStore";
// import { useNavigate } from "react-router-dom";

// const PromptsTopbar = ({ search, setSearch, onAdd }) => {
//   const { user, logout } = useAuthStore();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   return (
//     <div className="h-16 bg-white border-b flex items-center px-6 gap-4">

//       {/* LOGO */}
//       <div className="font-bold text-lg text-maroon whitespace-nowrap">
//         SMART PROMPT
//       </div>

//       {/* SEARCH */}
//       <div className="flex-1 max-w-xl relative">
//         <Search
//           size={18}
//           className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//         />
//         <input
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           placeholder="Search prompts, tags, content..."
//           className="w-full pl-10 pr-4 py-2 rounded-lg
//                      border border-gray-200
//                      focus:outline-none focus:ring-2
//                      focus:ring-maroon/30"
//         />
//       </div>

//       {/* ADMIN ACTION */}
//      {user && (
//   <button
//     onClick={onAdd}
//     className="flex items-center gap-2
//                bg-maroon text-white
//                px-4 py-2 rounded-lg
//                text-sm font-semibold
//                hover:bg-maroon/90 transition"
//   >
//     <Plus size={16} />
//     Add Prompt
//   </button>
// )}


//       {/* LOGOUT (for admin + editor) */}
//       <button
//         onClick={handleLogout}
//         className="flex items-center gap-2
//                    px-3 py-2 rounded-lg text-sm font-medium
//                    text-gray-600 hover:text-red-600 transition"
//       >
//         <LogOut size={16} />
//         Logout
//       </button>

//     </div>
//   );
// };

// export default PromptsTopbar;

// import { Search, Plus, LogOut, X } from "lucide-react";
// import useAuthStore from "../../store/authStore";
// import { useNavigate } from "react-router-dom";

// const PromptsTopbar = ({
//   search,
//   setSearch,
//   selectedCategory,
//   selectedTag,
//   onClearFilters,
//   onAdd,
//    onOpenMenu 
// }) => {
  
//   const { user, logout } = useAuthStore();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/login");
//   };

//   const hasFilter = selectedCategory || selectedTag;

//   return (
//    <div className="
//   bg-white border-b px-4 sm:px-6 py-3 font-poppins
//   sticky top-0 z-50
// ">


//       ================= MOBILE LAYOUT =================
//       <div className="md:hidden space-y-3">

//         {/* Row 1: Logo + Logout */}
//         {/* <div className="flex items-center justify-between">
//           <div className="font-extrabold text-lg text-maroon tracking-wide">
//             PROMPT VAULT
//           </div>

//           <button
//             onClick={handleLogout}
//             className="flex items-center gap-2
//                        bg-maroon text-white
//                        px-3 py-2 rounded-lg text-sm font-medium"
//           >
//             <LogOut size={16} />
//             Logout
//           </button>
//         </div> */}

//         <div className="flex items-center justify-between">
//   <div className="font-extrabold text-lg text-maroon tracking-wide">
//     PROMPT VAULT
//   </div>

//   <button
//     onClick={onOpenMenu}
//     className="p-2 rounded-lg border hover:bg-gray-100"
//   >
//     ☰
//   </button>
// </div>


//         {/* Row 2: Search */}
//         <SearchBar search={search} setSearch={setSearch} />

//         {/* Row 3: Filters */}
//         <FilterStatus
//           hasFilter={hasFilter}
//           selectedCategory={selectedCategory}
//           selectedTag={selectedTag}
//           onClearFilters={onClearFilters}
//         />

//         {/* Row 4: Add Prompt */}
//         {user && (
//           <button
//             onClick={onAdd}
//             className="w-full flex items-center justify-center gap-2
//                        bg-maroon text-white
//                        py-2.5 rounded-lg font-semibold"
//           >
//             <Plus size={16} />
//             Add Prompt
//           </button>
//         )}
//       </div>

//       {/* ================= DESKTOP / TABLET ================= */}
//       <div className="hidden md:flex items-center gap-4">

//         {/* Logo */}
//         <div className="font-extrabold text-xl text-maroon whitespace-nowrap tracking-wide">
//           PROMPT VAULT
//         </div>

//         {/* Search */}
//         <SearchBar search={search} setSearch={setSearch} />

//         {/* Filters */}
//         <FilterStatus
//           hasFilter={hasFilter}
//           selectedCategory={selectedCategory}
//           selectedTag={selectedTag}
//           onClearFilters={onClearFilters}
//         />

//         {/* Actions */}
//         <div className="flex items-center gap-3 ml-auto">

//           {user && (
//             <button
//               onClick={onAdd}
//               className="flex items-center gap-2
//                          bg-maroon text-white
//                          px-4 py-2 rounded-lg font-semibold"
//             >
//               <Plus size={16} />
//               Add Prompt
//             </button>
//           )}

//           <button
//             onClick={handleLogout}
//             className="flex items-center gap-2
//                        px-3 py-2 text-gray-600 hover:text-red-600"
//           >
//             <LogOut size={16} />
//             Logout
//           </button>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default PromptsTopbar;

// /* ================= SUB COMPONENTS ================= */

// const SearchBar = ({ search, setSearch }) => (
//   <div className="flex-1 max-w-2xl relative">
//     <Search
//       size={18}
//       className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//     />
//     <input
//       value={search}
//       onChange={(e) => setSearch(e.target.value)}
//       placeholder="Search prompts, categories, tags..."
//       className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200
//                  focus:outline-none focus:ring-2 focus:ring-maroon/30 text-sm"
//     />
//   </div>
// );

// const FilterStatus = ({
//   hasFilter,
//   selectedCategory,
//   selectedTag,
//   onClearFilters
// }) => (
//   <div className="flex flex-wrap gap-2 items-center">

//     {selectedCategory && <Chip label="Category active" />}
//     {selectedTag && <Chip label={`Tag: ${selectedTag}`} />}

//     {!hasFilter && (
//       <span className="text-xs text-gray-400">No filters</span>
//     )}

//     {hasFilter && (
//       <button
//         onClick={onClearFilters}
//         className="flex items-center gap-1 text-xs text-red-600 hover:underline"
//       >
//         <X size={14} /> Clear
//       </button>
//     )}
//   </div>
// );

// const Chip = ({ label }) => (
//   <span className="px-3 py-1 text-xs rounded-full bg-maroon/10 text-maroon font-medium">
//     {label}
//   </span>
// );





import { Search, Plus, LogOut, X } from "lucide-react";
import useAuthStore from "../../store/authStore";
import { useNavigate } from "react-router-dom";

const PromptsTopbar = ({
  search,
  setSearch,
  selectedCategory,
  selectedTag,
  onClearFilters,
  onAdd,
   onOpenMenu 
}) => {
  
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const hasFilter = selectedCategory || selectedTag;

  return (
   <div className="
  bg-white border-b px-4 sm:px-6 py-3 font-poppins
  sticky top-0 z-50
">


     
     {/* MOBILE + TABLET */}
<div className="lg:hidden space-y-3">

  {/* Logo + Menu */}
  <div className="flex items-center justify-between">
    <div className="font-extrabold text-lg text-maroon">
      PROMPT VAULT
    </div>

    <button
      onClick={onOpenMenu}
      className="p-2 rounded-lg border hover:bg-gray-100"
    >
      ☰
    </button>
  </div>

  {/* Search */}
  <SearchBar search={search} setSearch={setSearch} />

  {/* Filters */}
  <FilterStatus
    hasFilter={hasFilter}
    selectedCategory={selectedCategory}
    selectedTag={selectedTag}
    onClearFilters={onClearFilters}
  />

  {/* Add Prompt */}
  {user && (
    <button
      onClick={onAdd}
      className="w-full bg-maroon text-white py-2.5 rounded-lg font-semibold"
    >
      + Add Prompt
    </button>
  )}
</div>


      {/* ================= DESKTOP / TABLET ================= */}
   {/* DESKTOP */}
<div className="hidden lg:flex items-center gap-4">

  <div className="font-extrabold text-xl text-maroon">
    PROMPT VAULT
  </div>

  <SearchBar search={search} setSearch={setSearch} />

  <FilterStatus
    hasFilter={hasFilter}
    selectedCategory={selectedCategory}
    selectedTag={selectedTag}
    onClearFilters={onClearFilters}
  />

  <div className="ml-auto flex items-center gap-3">
    {user && (
      <button
        onClick={onAdd}
        className="bg-maroon text-white px-4 py-2 rounded-lg font-semibold"
      >
        + Add Prompt
      </button>
    )}

    <button
      onClick={handleLogout}
      className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-red-600"
    >
      Logout
    </button>
  </div>
</div>

    </div>
  );
};

export default PromptsTopbar;

/* ================= SUB COMPONENTS ================= */

const SearchBar = ({ search, setSearch }) => (
<div className="flex-1 w-full lg:max-w-2xl relative">

    <Search
      size={18}
      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
    />
    <input
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search prompts, categories, tags..."
      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200
                 focus:outline-none focus:ring-2 focus:ring-maroon/30 text-sm"
    />
  </div>
);

const FilterStatus = ({
  hasFilter,
  selectedCategory,
  selectedTag,
  onClearFilters
}) => (
  <div className="flex flex-wrap gap-2 items-center">

    {selectedCategory && <Chip label="Category active" />}
    {selectedTag && <Chip label={`Tag: ${selectedTag}`} />}

    {!hasFilter && (
      <span className="text-xs text-gray-400">No filters</span>
    )}

    {hasFilter && (
      <button
        onClick={onClearFilters}
        className="flex items-center gap-1 text-xs text-red-600 hover:underline"
      >
        <X size={14} /> Clear
      </button>
    )}
  </div>
);

const Chip = ({ label }) => (
  <span className="px-3 py-1 text-xs rounded-full bg-maroon/10 text-maroon font-medium">
    {label}
  </span>
);
