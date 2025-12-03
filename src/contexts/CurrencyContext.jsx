import { createContext, useState, useEffect } from 'react'

export const CurrencyContext = createContext()

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState(localStorage.getItem('currency') || 'USD')

  useEffect(() => {
    localStorage.setItem('currency', currency)
  }, [currency])

  const changeCurrency = (curr) => {
    setCurrency(curr)
  }

  return (
    <CurrencyContext.Provider value={{ currency, changeCurrency }}>
      {children}
    </CurrencyContext.Provider>
  )
}
