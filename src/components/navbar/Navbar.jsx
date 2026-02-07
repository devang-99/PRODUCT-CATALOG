import { Link } from "react-router-dom"
import "./Navbar.css"

const Navbar = ({ searchQuery, setSearchQuery }) => {
  const cart = JSON.parse(localStorage.getItem("cart")) || []

  return (
    <div className="navbar">
      <h2>Amazon</h2>

      {setSearchQuery && (
        <input
        className="input-search"
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      )}

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/cart">Cart ({cart.length})</Link>
      </div>
    </div>
  )
}

export default Navbar
