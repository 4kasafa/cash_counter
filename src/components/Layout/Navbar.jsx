import { Eraser, Save, Menu, EllipsisVertical } from "lucide-react";
import { useSidebar } from "../../contexts/SidebarContext";

export default function Navbar() {
  const { setIsMobileNavOpen } = useSidebar();
  return (
    <nav className="bg-white shadow-sm pl-4 pr-2 py-3 flex items-center justify-between">
      {/* left Section */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsMobileNavOpen(true)}
          className="md:hidden text-gray-500 hover:text-gray-800 transition-colors duration-200"
        >
          <Menu size={24} />
        </button>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-800">
            Cash Counter
          </h1>
        </div>
      </div>
      {/* right section */}
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400">
          <Eraser size={16} />
          <span className="hidden sm:inline">Clear</span>
        </button>
        <button className="flex items-center sm:gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2">
          <Save size={16} />
          <span className="hidden sm:inline">Save</span>
        </button>
        <button className="text-gray-500 hover:text-gray-800
        hover:bg-gray-200 p-2 rounded-full
        active:text-gray-800
        active:bg-gray-200 transition-colors duration-200">
          <EllipsisVertical size={16} />
        </button>
      </div>
    </nav>
  );
}