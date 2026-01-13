import { Route, Routes } from "react-router-dom"
import Home from "../pages/Home"
import Cart from "../pages/Cart"
import Shop from "../pages/Shop"
import ProductDetail from "../pages/ProductDetail"
import Services from "../services/Services"
import Error from "../pages/Error"

const MyRouter = () => {
  return (
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/productDetail" element={<ProductDetail />} />
        <Route path="/error" element={<Error />} />
        <Route path="/services" element={<Services />} />
    </Routes>
  )
}

export default MyRouter