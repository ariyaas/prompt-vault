
import { useEffect, useState } from "react";
import CategoriesSidebar from "./CategoriesSidebar";
import PromptList from "./PromptList";
import PromptViewer from "./PromptViewer";
import PromptsTopbar from "./PromptsTopbar";
import PromptModal from "../../components/prompts/PromptModal";
import { getPromptsAPI, deletePromptAPI } from "../../api/prompt.api";
import CategoriesTopBar from "../../components/prompts/CategoriesTopBar";
import MobileMenuDrawer from "../../components/mobile/MobileMenuDrawer";
const PromptsLayout = () => {
  const [prompts, setPrompts] = useState([]);
  const [selectedPrompt, setSelectedPrompt] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedTag, setSelectedTag] = useState(null);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [openModal, setOpenModal] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState(null);
   
const [menuOpen, setMenuOpen] = useState(false);
const [showViewerMobile, setShowViewerMobile] = useState(false);

  
  const loadPrompts = async () => {
    try {
      const res = await getPromptsAPI({
        search,
        category: selectedCategory,
        tag: selectedTag
      });

      setPrompts(res.data);
      setSelectedPrompt(res.data[0] || null);
    } catch {
      console.error("Failed to load prompts");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
  setShowViewerMobile(false);
}, [selectedCategory, selectedTag, search]);


  useEffect(() => {
    loadPrompts();
  }, [selectedCategory, selectedTag, search]);

  if (loading) {
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-3 bg-[#f7f8fa]">
      <div className="text-6xl animate-bounce">😊</div>
      <p className="text-xl font-semibold text-gray-700">
        Loading your prompts…
      </p>
      <p className="text-sm text-gray-500">
        Just a second ✨
      </p>
    </div>
  );
}



  return (
<div className="h-screen flex flex-col bg-[#f7f8fa] font-poppins overflow-hidden">

      
      {/* <PromptsTopbar
  search={search}
  setSearch={setSearch}
  selectedCategory={selectedCategory}
  selectedTag={selectedTag}
  onClearFilters={() => {
    setSelectedCategory(null);
    setSelectedTag(null);
    setSearch("");
  }}
  onAdd={() => {
    setEditingPrompt(null);
    setOpenModal(true);
  }}
/> */}

<PromptsTopbar
  search={search}
  setSearch={setSearch}
  selectedCategory={selectedCategory}
  selectedTag={selectedTag}
  onClearFilters={() => {
    setSelectedCategory(null);
    setSelectedTag(null);
    setSearch("");
  }}
  onAdd={() => {
    setEditingPrompt(null);
    setOpenModal(true);
  }}
  onOpenMenu={() => setMenuOpen(true)}   // ✅ ADD ONLY THIS LINE
/>

<MobileMenuDrawer
  open={menuOpen}
  onClose={() => setMenuOpen(false)}
/>


 {/* 👇 MOBILE/TABLET CATEGORY BAR */}
    <CategoriesTopBar
      selectedCategory={selectedCategory}
      onSelectCategory={(cat) => {
        setSelectedCategory(cat);
        setSelectedTag(null);
      }}
    />



<div className="flex flex-1 overflow-hidden min-w-0 p-4 gap-4">

      <aside className="hidden lg:block w-64">
  <div className="
    bg-white rounded-xl shadow-sm
    h-full overflow-y-auto
    sticky top-[72px]
  ">
    <CategoriesSidebar
      selectedCategory={selectedCategory}
      onSelectCategory={(cat) => {
        setSelectedCategory(cat);
        setSelectedTag(null);
      }}
    />
  </div>
</aside>



   <section
  className={`
    w-full
    md:flex-[0.5]
    lg:flex-[0.6]
    ${showViewerMobile ? "hidden md:block" : ""}
  `}
>


  <div className="bg-white rounded-xl shadow-sm h-full overflow-auto">

         {/* <PromptList
  prompts={prompts}
  selectedPrompt={selectedPrompt}
  onSelectPrompt={setSelectedPrompt}
  onEditPrompt={(p) => {
    setEditingPrompt(p);
    setOpenModal(true);
  }}
  onDeletePrompt={async (id) => {
    if (!confirm("Delete this prompt?")) return;
    await deletePromptAPI(id);
    loadPrompts();
  }}
/> */}

<PromptList
  prompts={prompts}
  selectedPrompt={selectedPrompt}
  onSelectPrompt={(p) => {
    setSelectedPrompt(p);

    // 👇 mobile only
    if (window.innerWidth < 768) {
      setShowViewerMobile(true);
    }
  }}
  onEditPrompt={(p) => {
    setEditingPrompt(p);
    setOpenModal(true);
  }}
  onDeletePrompt={async (id) => {
    if (!confirm("Delete this prompt?")) return;
    await deletePromptAPI(id);
    loadPrompts();
  }}
/>

</div>
        </section>

        <section
  className="
    hidden
    md:block
    md:flex-[0.5]
    lg:flex-[0.4]
  "
>

  <div className="bg-white rounded-xl shadow-sm h-full overflow-auto">

          <PromptViewer
            prompt={selectedPrompt}
            onTagClick={setSelectedTag}
          />
</div>
        </section>
        {/* ================= MOBILE FULL VIEWER ================= */}
{showViewerMobile && selectedPrompt && (
  <div className="fixed inset-0 z-50 bg-white flex flex-col md:hidden">

    {/* Top bar */}
    <div className="h-14 border-b flex items-center px-4">
      <button
        onClick={() => setShowViewerMobile(false)}
        className="text-maroon font-semibold"
      >
        ← Back
      </button>
    </div>

    {/* Viewer content */}
    <div className="flex-1 overflow-y-auto">
      <PromptViewer
        prompt={selectedPrompt}
        onTagClick={setSelectedTag}
      />
    </div>
  </div>
)}


      </div>

      <PromptModal
        isOpen={openModal}
        editingPrompt={editingPrompt}
        onClose={() => setOpenModal(false)}
        onSuccess={loadPrompts}
      />
    </div>
  );
};

export default PromptsLayout;
