import { PlusSquare, DollarSign, Download, History, Palette, Settings } from "lucide-react";

export const sidebarItems = [
  { icon: <PlusSquare size={20} />, text: "Add New" },
  { icon: <DollarSign size={20} />, text: "Currency" },
  { icon: <History size={20} />, text: "History" },
  { icon: <Settings size={20} />, text: "Settings", last: true },
];