import { useEffect, useState } from "react"
import Navbar from "../navbar/Navbar"

const About = () => {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.products))
  }, [])

  return (
    <div>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h2>Product Information</h2>

        {products.map(product => (
          <div key={product.id}
            style={{
              border: "1px solid black",
              marginBottom: "15px",
              padding: "10px",
              display: "flex",
              gap: "15px"
            }}
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              style={{ width: "120px", height: "120px", objectFit: "cover" }}
            />

            <div>
              <h4>{product.title}</h4>
              <p>Brand: {product.brand}</p>
              <p>Category: {product.category}</p>
              <p>Price: ${product.price}</p>
              <p>{product.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default About
