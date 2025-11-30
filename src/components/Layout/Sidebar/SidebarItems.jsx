import { useSidebar } from "../../../contexts/SidebarContext";

export default function SidebarItems({ icon, text, action, onOpenModal }) {

  const { expand, setIsMobileNavOpen } = useSidebar();

  const handleClick = () => {
    setIsMobileNavOpen(false);

    if (action === "openModal") {
      onOpenModal?.(text);
    }

  };

  return (
    <li
      onClick={handleClick}
      className={`
        relative flex items-center py-2 px-3 mb-2
        font-medium rounded-md cursor-pointer
        transition-colors group hover:bg-indigo-50 text-gray-600 hover:text-indigo-700 active:bg-indigo-50 active:text-indigo-700
    `}
    >
      {icon}
      <span
        className={`overflow-hidden transition-all ${
          expand ? "w-52 ml-3" : "w-0"
        }`}
      >
        {text}
      </span>

      {!expand && (
        <div
          className={`
            absolute left-full rounded-md px-2 py-1 ml-6 w-max
            bg-indigo-100 text-indigo-800 text-sm
            invisible opacity-20 -translate-x-3 transition-all
            group-hover:visible group-hover:opacity-100 group-hover:translate-x-0
        `}
        >
          {text}
        </div>
      )}
    </li>
  );
}