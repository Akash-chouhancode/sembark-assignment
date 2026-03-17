import { makeAutoObservable } from "mobx"
import { Product } from "../types/Product"

class CartStore {
  cart: Product[] = []

 constructor() {
  makeAutoObservable(this)

  const savedCart = localStorage.getItem("cart")
  if (savedCart) {
    this.cart = JSON.parse(savedCart)
  }
}

  addToCart(product: Product) {
  this.cart.push(product)
  localStorage.setItem("cart", JSON.stringify(this.cart))
}

 removeFromCart(id: number) {
  this.cart = this.cart.filter(item => item.id !== id)
  localStorage.setItem("cart", JSON.stringify(this.cart))
}

  get totalItems() {
    return this.cart.length
  }

  get totalPrice() {
    return this.cart.reduce((sum, item) => sum + item.price, 0)
  }
}

export const cartStore = new CartStore()