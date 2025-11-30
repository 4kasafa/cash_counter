import { PlusSquare, DollarSign, History, Settings, Printer } from "lucide-react";

export const sidebarItems = [
  { icon: <PlusSquare size={20} />,
    text: "Add New",
    action: "openModal"
  },
  { icon: <DollarSign size={20} />, text: "Currency" },
  { icon: <Printer size={20} />, text: "Print" },
  { icon: <History size={20} />, text: "History" },
  { icon: <Settings size={20} />, text: "Settings", last: true },
];