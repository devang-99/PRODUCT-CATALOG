import { Routes, Route } from "react-router-dom"
import Home from "./pages/home/Home"
import About from "./components/about/About"
import Cart from "./components/cart/Cart"
import ProductDetail from "./pages/productDetails/ProductDetail"
import Dashboard from "./pages/dashBoard/Dashboard"

function App() {
  return (
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/product/:id" element={<ProductDetail />} />
    </Routes>
  )
}

export default App
