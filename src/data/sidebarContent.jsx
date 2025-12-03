import { PlusSquare, DollarSign, History, Printer } from "lucide-react";

export const sidebarItems = [
  { icon: <PlusSquare size={20} />,
    text: "Add New",
    action: "AddNew"
  },
  { icon: <DollarSign size={20} />, text: "Currency", action: "Currency" },
  { icon: <Printer size={20} />, text: "Print", action: "Print" },
  { icon: <History size={20} />, text: "History", action: "History" },
];