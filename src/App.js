// src/App.js
import React, { useState } from "react";

const products = [
  { id: 1, name: "T-Shirt", price: 299 },
  { id: 2, name: "Sneakers", price: 1299 },
  { id: 3, name: "Backpack", price: 899 },
];

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🛒 My Shopping Site</h1>

      <h2>Products</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "8px",
              width: "150px",
            }}
          >
            <h3>{p.name}</h3>
            <p>₱{p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <ul>
          {cart.map((item, index) => (
            <li key={index}>
              {item.name} - ₱{item.price}{" "}
              <button onClick={() => removeFromCart(index)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      <h3>Total: ₱{total}</h3>
    </div>
  );
}
