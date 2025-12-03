import { useContext, useState, useEffect } from "react";
import { Navbar, Sidebar, SidebarItems, TitleCard, Modal, Content, SettingsModal, HistoryModal } from "./components";
import { useSidebar } from "./contexts/SidebarContext";
import { sidebarItems } from "./data/sidebarContent";
import { ThemeContext } from "./contexts/ThemeContext";
import { CashCounterContext } from "./contexts/CashCounterContext";

function App() {
  const { isMobile, setIsMobileNavOpen, isMobileNavOpen } = useSidebar();
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [activeModal, setActiveModal] = useState(null);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);

  // State for TitleCard lifted up
  const [titleCardData, setTitleCardData] = useState(() => {
    const savedData = localStorage.getItem('titleCardData');
    return savedData ? JSON.parse(savedData) : {
        title: 'Fast Counter',
        showDate: true,
        notes: ''
    };
  });

  useEffect(() => {
    localStorage.setItem('titleCardData', JSON.stringify(titleCardData));
  }, [titleCardData]);

  // State for the "Add New" modal form
  const [newTitle, setNewTitle] = useState('');

  const cashCounter = useContext(CashCounterContext);

  const handleStartNew = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    // Update title card data
    setTitleCardData({
      title: newTitle,
      showDate: true,
      notes: ''
    });

    // Clear counts
    cashCounter.clearCounts();

    // Close modal and reset form
    onCloseModal();
    setNewTitle('');
  };

  const onOpenModal = (modalType) => {
    if (modalType === 'History') {
      setIsHistoryModalOpen(true);
    } else if (modalType === 'Currency') {
      setIsSettingsModalOpen(true);
    } else if (modalType === 'Print') {
      window.print();
    }
    else {
      setActiveModal(modalType);
    }
  }

  const onCloseModal = () => {
    setActiveModal(null);
  }

  const regularSidebarItems = sidebarItems.filter((item) => !item.last);
  const lastSidebarItems = sidebarItems.filter((item) => item.last);
  const renderedRegularItems = regularSidebarItems.map((item, index) => (
    <SidebarItems
      key={index}
      icon={item.icon}
      text={item.text}
      action={item.action}
      onOpenModal={onOpenModal}
    />
  ));

  const renderedLastItems = lastSidebarItems.map((item, index) => (
    <SidebarItems key={index} icon={item.icon} text={item.text} action={item.action} />
  ));

  const sidebarContent = (
    <>
      {renderedRegularItems}
    </>
  );

  return (
    <div className={theme}>
        <div className="flex h-screen bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200">
          {!isMobile && (
            <Sidebar lastItems={renderedLastItems}>{sidebarContent}</Sidebar>
          )}
          <div className="flex-1 flex flex-col overflow-hidden">
            <Navbar toggleTheme={toggleTheme} theme={theme} onOpenSettings={() => setIsSettingsModalOpen(true)} />
            <main className="flex-1 overflow-y-auto p-6 md:p-8">
              <div className="container mx-auto max-w-4xl">
                <TitleCard data={titleCardData} onSave={setTitleCardData} />
                <Content />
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
        {activeModal === "AddNew" && (
          <Modal isOpen={true} onClose={onCloseModal}>
            <form onSubmit={handleStartNew} className="p-4 space-y-4">
              <h2 className="text-xl font-bold mb-4 dark:text-gray-200">Start New Calculation</h2>
              <div>
                <input
                  type="text"
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600 border-gray-300"
                  placeholder="Enter new title..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                Start New
              </button>
            </form>
          </Modal>
        )}
        <SettingsModal isOpen={isSettingsModalOpen} onClose={() => setIsSettingsModalOpen(false)} />
        <HistoryModal isOpen={isHistoryModalOpen} onClose={() => setIsHistoryModalOpen(false)} />
    </div>
  );
}

export default App;


