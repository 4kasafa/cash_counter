import { ChevronFirst, ChevronLast } from "lucide-react";
import logo from "/vite.svg";
import { useSidebar } from "../../../contexts/SidebarContext";

export default function Sidebar({ children, lastItems }) {
  const { isMobile, expand, setIsSidebarOpen, setIsMobileNavOpen } = useSidebar();

  const handleClose = () => {
    if (isMobile) {
      setIsMobileNavOpen(false);
    } else {
      setIsSidebarOpen((curr) => !curr);
    }
  };

  return (
    <aside className="z-40 h-full">
      <nav className="h-full flex flex-col bg-white border-r shadow-sm">
        {/* Top Section */}
        <div className={`px-4 py-3 flex ${ expand ? "justify-between" : "flex-col" } items-center`}>
          <img
            src={logo}
            alt=""
            className={`w-8 ${expand ? "" : "mb-4"}`}
          />
          <button
            onClick={handleClose}
            className="p-2 rounded-full hover:bg-gray-200 active:bg-gray-300 transition-colors duration-200"
          >
            {isMobile ? (
              <ChevronFirst />
            ) : expand ? (
              <ChevronFirst />
            ) : (
              <ChevronLast />
            )}
          </button>
        </div>

        <hr className="mb-2 border-gray-200" />

        {/* Navigation Links */}
        <ul className="flex-1 px-3">{children}</ul>

        {/* Bottom items */}
        {lastItems && (
          <ul className="px-3">
            <hr className="my-2 border-gray-200" />
            {lastItems}
          </ul>
        )}
      </nav>
    </aside>
  );
}