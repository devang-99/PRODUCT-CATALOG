// import { useEffect, useState } from 'react'
// import Navbar from '../components/Navbar'
// import Card from '../components/Card'
// import './Home.css'

// const Home = () => {
//   const [products, setProducts] = useState([])
//   const [searchQuery, setSearchQuery] = useState('')
//   const [cart, setCart] = useState([])
//   const [currentPage, setCurrentPage] = useState(1)

//   const productsPerPage = 12

//   useEffect(() => {
//     const baseUrl = 'https://dummyjson.com/products'
//     const url = searchQuery
//       ? `${baseUrl}/search?q=${encodeURIComponent(searchQuery)}`
//       : baseUrl

//     fetch(url)
//       .then(res => {
//         if (!res.ok) {
//           throw new Error(`HTTP error! status: ${res.status}`)
//         }
//         return res.json()
//       })
//       .then(data => {
//         setProducts(data.products || [])
//         setCurrentPage(1)
//       })
//       .catch(err => {
//         console.error("Fetch error:", err)
//         setProducts([])
//       })
//   }, [searchQuery])

//   useEffect(() => {
//     const savedCart = JSON.parse(localStorage.getItem("cart"))
//     if (savedCart) setCart(savedCart)
//   }, [])

//   useEffect(() => {
//     localStorage.setItem("cart", JSON.stringify(cart))
//   }, [cart])

//   const addToCart = (product) => {
//     const existingProduct = cart.find(item => item.id === product.id)

//     if (existingProduct) {
//       const updatedCart = cart.map(item =>
//         item.id === product.id
//           ? { ...item, quantity: item.quantity + 1 }
//           : item
//       )
//       setCart(updatedCart)
//     } else {
//       setCart([...cart, { ...product, quantity: 1 }])
//     }
//   }

//   // 🔹 Pagination logic
//   const lastIndex = currentPage * productsPerPage
//   const firstIndex = lastIndex - productsPerPage
//   const currentProducts = products.slice(firstIndex, lastIndex)

//   const totalPages = Math.ceil(products.length / productsPerPage)

//   return (
//     <div>
//       <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

//       <div className="card-flex">
//         {currentProducts.length > 0 ? (
//           currentProducts.map(item => (
//             <Card
//               key={item.id}
//               product={item}
//               addToCart={addToCart}
//             />
//           ))
//         ) : (
//           <p>No products found matching "{searchQuery}"</p>
//         )}
//       </div>

//       {/* Pagination buttons */}
//       <div style={{ textAlign: "center", marginBottom: "20px" }}>
//         <button
//           onClick={() => setCurrentPage(currentPage - 1)}
//           disabled={currentPage === 1}
//           style={{ marginRight: "10px", padding: "8px" }}
//         >
//           Previous
//         </button>

//         <button
//           onClick={() => setCurrentPage(currentPage + 1)}
//           disabled={currentPage === totalPages}
//           style={{ padding: "8px" }}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   )
// }

// export default Home


import { useEffect, useState } from 'react'
import Navbar from "../../components/navbar/Navbar"
import Card from '../../components/card/Card'
import './Home.css'

const Home = () => {
  const [products, setProducts] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [cart, setCart] = useState([])
  const [currentPage, setCurrentPage] = useState(1)

  const productsPerPage = 12

  // 🔹 Debounce logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery)
    }, 500)

    return () => clearTimeout(timer)
  }, [searchQuery])

  // 🔹 API call using debouncedSearch
  useEffect(() => {
    const baseUrl = 'https://dummyjson.com/products'
    const url = debouncedSearch
      ? `${baseUrl}/search?q=${encodeURIComponent(debouncedSearch)}`
      : baseUrl

    fetch(url)
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`)
        }
        return res.json()
      })
      .then(data => {
        setProducts(data.products || [])
        setCurrentPage(1)
      })
      .catch(err => {
        console.error("Fetch error:", err)
        setProducts([])
      })
  }, [debouncedSearch])

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart"))
    if (savedCart){ setCart(savedCart)}
  }, [])

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => {
    const existingProduct = cart.find(item => item.id === product.id)

    if (existingProduct) {
      const updatedCart = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
      setCart(updatedCart)
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  // 🔹 Pagination
  const lastIndex = currentPage * productsPerPage
  const firstIndex = lastIndex - productsPerPage
  const currentProducts = products.slice(firstIndex, lastIndex)
  const totalPages = Math.ceil(products.length / productsPerPage)

  return (
    <div>
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="card-flex">
        {currentProducts.length > 0 ? (
          currentProducts.map(item => (
            <Card
              key={item.id}
              product={item}
              addToCart={addToCart}
            />
          ))
        ) : (
          <p>No products found matching "{debouncedSearch}"</p>
        )}
      </div>

      {/* Pagination buttons */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          style={{ marginRight: "10px", padding: "8px" }}
        >
          Previous
        </button>

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          style={{ padding: "8px" }}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Home


//DONE FOR THE DAY