import { Link } from "react-router-dom"
import "./Card.css"

const Card = ({ product, addToCart }) => {
  return (
    <div className="card">
      <img src={product.thumbnail} />
      <h4>{product.title}</h4>
      <p>${product.price}</p>

     <div className="detail">
       <button className="add-cart-btn" onClick={() => addToCart(product)}>
        Add to Cart
      </button>

      <Link to={`/product/${product.id}`}>
        <button className="det-btn">Details</button>
      </Link>
     </div>
    </div>
  )
}

export default Card
