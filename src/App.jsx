import { Navbar, Sidebar, SidebarItems } from "./components/index";
import { useSidebar } from "./contexts/SidebarContext";
import { sidebarItems } from "./data/sidebarContent";

function App() {
  const { isMobile, setIsMobileNavOpen, isMobileNavOpen } = useSidebar();

  const sidebarContent = sidebarItems.map((item, index) => (
    <SidebarItems key={index} icon={item.icon} text={item.text} />
  ));
  return (
    <>
      <div className="flex h-screen bg-gray-100">
        {!isMobile && <Sidebar>{sidebarContent}</Sidebar>}
        <div className="flex-1 flex flex-col overflow-hidden">
          <Navbar />
          <main className="flex-1 overflow-y-auto p-6 md:p-8">
            <div className="container mx-auto max-w-4xl">
              <div className="bg-white rounded-2xl shadow-md p-8">
                <h2 className="text-3xl font-bold text-gray-800 tracking-tight mb-4">
                  Welcome to Cash Counter
                </h2>
                <p className="text-gray-600 text-lg">
                  This is a simple cash counter application, ready for your
                  content.
                </p>
              </div>
            </div>
          </main>
        </div>
      </div>
      {isMobile && isMobileNavOpen && (
        <div className="fixed inset-0 z-30 flex">
          <div className="w-4/5 max-w-xs h-full">
            <Sidebar>{sidebarContent}</Sidebar>
          </div>
          <div
            className="flex-1 h-full bg-black/50"
            onClick={() => setIsMobileNavOpen(false)}
          ></div>
        </div>
      )}
    </>
  );
}

export default App;
