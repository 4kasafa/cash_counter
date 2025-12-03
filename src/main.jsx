import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { SidebarProvider } from './contexts/SidebarContext.jsx'
import { ThemeProvider } from './contexts/ThemeContext.jsx'
import { LanguageProvider } from './contexts/LanguageContext.jsx'
import { CurrencyProvider } from './contexts/CurrencyContext.jsx'
import { HistoryProvider } from './contexts/HistoryContext.jsx'
import { CashCounterProvider } from './contexts/CashCounterContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <CurrencyProvider>
          <HistoryProvider>
            <CashCounterProvider>
              <SidebarProvider>
                <App />
              </SidebarProvider>
            </CashCounterProvider>
          </HistoryProvider>
        </CurrencyProvider>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
)
