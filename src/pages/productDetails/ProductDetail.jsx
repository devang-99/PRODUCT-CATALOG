import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"
import Navbar from "../../components/navbar/Navbar"
import "./ProductDetail.css"

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [cart, setCart] = useState([])

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
  }, [id])

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart"))
    if (savedCart)
      { setCart(savedCart)}
  }, [])

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  const addToCart = () => {
    const existingProduct = cart.find(item => item.id === product.id)

    if (existingProduct) {
      setCart(
        cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      )
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  if (!product) return <p>Loading...</p>

  return (
    <div>
      <Navbar />

      <div className="detail-page">
        <div className="detail-card">
          <img
            src={product.thumbnail}
            className="detail-image"
          />

          <div className="detail-info">
            <h2>{product.title}</h2>
            <p><b>Brand:</b> {product.brand}</p>
            <p><b>Category:</b> {product.category}</p>
            <p className="price">₹ {product.price}</p>
            <p>{product.description}</p>

            <button className="cart-btn" onClick={addToCart}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
