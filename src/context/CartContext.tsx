import React, { createContext } from "react"
import { cartStore } from "../store/CartStore"

export const CartContext = createContext(cartStore)

export const CartProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  return (
    <CartContext.Provider value={cartStore}>
      {children}
    </CartContext.Provider>
  )
}