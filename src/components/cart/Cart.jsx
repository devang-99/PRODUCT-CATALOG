import { useEffect, useState } from 'react';
import Navbar from '../navbar/Navbar';
import './Cart.css';

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(savedCart);
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // const handleQuantityChange = (itemId, change) => {
  //   const updatedCart = cart.map(item => {
  //     if (item.id === itemId) {
  //       const newQuantity = item.quantity + change;
  // we have removed thuis as it do check quantity and if it do not satisfied i return all the products
  //       if (newQuantity >= 1) {
  //         return { ...item, quantity: newQuantity };
  //       }
  //     }
  //     return item;
  //   });
  //   setCart(updatedCart.filter(item => item.quantity > 0)); 
  // };

  const handleQuantityChange = (itemId, change) => {
  const updatedCart = cart.map(item => {
    if (item.id === itemId) {
      const newQuantity = item.quantity + change;
      return { ...item, quantity: newQuantity };
    }
    return item;
  });

  setCart(updatedCart.filter(item => item.quantity > 0));
};


  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  return (
    <div>
      <Navbar />
      <div className="cart-container">
        <h2 className="cart-title">My Cart</h2>
        {cart.length === 0 && <p>Cart is empty</p>}
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.thumbnail} width={80} alt={item.title} />
            <h4>{item.title}</h4>
            <p>Price per item: ${item.price.toFixed(2)}</p>
            <div className="quantity-controls">
              <button onClick={() => handleQuantityChange(item.id, -1)}>-</button>
              <span>Quantity: {item.quantity}</span>
              <button onClick={() => handleQuantityChange(item.id, 1)}>+</button>
            </div>
            <p>Total for item: ${(item.price * item.quantity).toFixed(2)}</p>
          </div>
        ))}
        {cart.length > 0 && (
          <div className="cart-total">
            <h3>Grand Total: ${calculateTotal()}</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
