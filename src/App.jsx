import { Navbar, Sidebar, SidebarItems } from "./components";
import { useSidebar } from "./contexts/SidebarContext";
import { sidebarItems } from "./data/sidebarContent";

function App() {
  const { isMobile, setIsMobileNavOpen, isMobileNavOpen } = useSidebar();

  const regularSidebarItems = sidebarItems.filter((item) => !item.last);
  const lastSidebarItems = sidebarItems.filter((item) => item.last);
  const renderedRegularItems = regularSidebarItems.map((item, index) => (
    <SidebarItems
    key={index}
    icon={item.icon} 
    text={item.text} 
    />
  ));

  const renderedLastItems = lastSidebarItems.map((item, index) => (
    <SidebarItems key={index} icon={item.icon} text={item.text} />
  ));

  const sidebarContent = (
    <>
      {renderedRegularItems}
    </>
  );

  return (
    <>
      <div className="flex h-screen bg-gray-100">
        {!isMobile && (
          <Sidebar lastItems={renderedLastItems}>{sidebarContent}</Sidebar>
        )}
        <div className="flex-1 flex flex-col overflow-hidden">
          <Navbar />
          <main className="flex-1 overflow-y-auto p-6 md:p-8">
            <div className="container mx-auto max-w-4xls">
              {/* Main Content Goes Here */}
            </div>
          </main>
        </div>
      </div>
      {isMobile && isMobileNavOpen && (
        <div className="fixed inset-0 z-30 flex">
          <div className="w-4/5 max-w-xs h-full transform translate-x-0 transition-transform duration-300 ease-in-out">
            <Sidebar lastItems={renderedLastItems}>{sidebarContent}</Sidebar>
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
