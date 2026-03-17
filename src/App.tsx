import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import ProductDetails from "./pages/ProductDetails"
import Cart from "./pages/Cart"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
function App() {
  return (
    <BrowserRouter>
        <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id/details" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
        <Footer />
    </BrowserRouter>
  )
}

export default App