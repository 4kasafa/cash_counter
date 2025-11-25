import { createContext, useContext, useState, useEffect, use } from "react";
import { useScreenSize } from "../hooks/useScreenSize";

const SidebarContext = createContext();

export const SidebarProvider = ({ children }) => {
    const { isMobile, isDesktop } = useScreenSize();
    const [isSidebarOpen, setIsSidebarOpen] = useState(isDesktop);
    const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

    useEffect(() => {
        setIsSidebarOpen(isDesktop);
    }, [isDesktop])

    useEffect(() => {
        if (!isMobile) {
            setIsMobileNavOpen(false);
        }
    }, [isMobile])

    const value = {
        isSidebarOpen,
        setIsSidebarOpen,
        isMobileNavOpen,
        setIsMobileNavOpen,
        isDesktop,
        isMobile,
        expand: isMobile ? true : isSidebarOpen,
    };

    return (
        <SidebarContext.Provider value={value}>
            {children}
        </SidebarContext.Provider>
    );
}

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (context === undefined) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
};
