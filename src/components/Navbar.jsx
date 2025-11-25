import { Printer, Save, Menu } from "lucide-react"

export default function Navbar() {
    return (
        <nav className="bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between">
            {/* left Section */}
            <div className="flex items-center gap-4">
                <button className="sm:hidden text-gray-600 hover:text-gray-800">
                    <Menu size={20} />
                </button>
                <div>
                    <h1 className="text-2xl font-semibold">Cash Counter</h1>
                </div>
            </div>
            {/* right section */}
            <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-800 transition-colors">
                    <Printer size={16} />
                    <span className="hidden sm:inline">PRINT</span>
                </button>
                <button className="flex items-center sm:gap-2 rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-400 hover:text-gray-800 transition-colors">
                    <Save size={16} />
                    <span className="hidden sm:inline">SAVE</span>
                </button>
            </div>
        </nav>
    )
}