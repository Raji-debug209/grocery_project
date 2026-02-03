import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

/* ===== IMAGE IMPORTS ===== */
import tomatoImg from "../images/Tomato_je.jpg.jpeg";
import potatoImg from "../images/potatos.jfif.jpeg";
import onionImg from "../images/onions.jfif.jpeg";
import carrotImg from "../images/carrots.jfif.jpeg";
import cabbageImg from "../images/cabbage.jfif.jpeg";
import cauliflowerImg from "../images/cauliflower.jfif.jpeg";
import spinachImg from "../images/Spinach.jfif.jpeg";
import appleImg from "../images/Apple.jfif.jpeg";
import bananaImg from "../images/Banana.jfif.jpeg";

import chickenImg from "../images/Chicken.jfif.jpeg";
import muttonImg from "../images/Mutton.jfif.jpeg";
import fishImg from "../images/salmon fish.jfif.jpeg";
import prawnsImg from "../images/prawns.jfif.jpeg";
import eggsImg from "../images/Eggs.jfif.jpeg";
import chickenLiverImg from "../images/chicken liver.jfif.jpeg";
import crabImg from "../images/crab.jfif.jpeg";
import porkImg from "../images/pork.jfif.jpeg";

export default function Home() {
  const navigate = useNavigate();

  /* ================= PRODUCTS ================= */
  const vegItems = [
    { id: 1, name: "Tomato", price: 20, unit: "250g", image: tomatoImg },
    { id: 2, name: "Potato", price: 15, unit: "250g", image: potatoImg },
    { id: 3, name: "Onion", price: 18, unit: "250g", image: onionImg },
    { id: 4, name: "Carrot", price: 22, unit: "250g", image: carrotImg },
    { id: 5, name: "Beans", price: 30, unit: "250g", image: cabbageImg },
    { id: 6, name: "Cabbage", price: 25, unit: "500g", image: cabbageImg },
    { id: 7, name: "Cauliflower", price: 28, unit: "500g", image: cauliflowerImg },
    { id: 8, name: "Spinach", price: 12, unit: "100g", image: spinachImg },
    { id: 9, name: "Apple", price: 60, unit: "250g", image: appleImg },
    { id: 10, name: "Banana", price: 25, unit: "250g", image: bananaImg },
  ];

  const nonVegItems = [
    { id: 11, name: "Chicken", price: 120, unit: "250g", image: chickenImg },
    { id: 12, name: "Mutton", price: 280, unit: "250g", image: muttonImg },
    { id: 13, name: "Fish", price: 150, unit: "250g", image: fishImg },
    { id: 14, name: "Prawns", price: 180, unit: "250g", image: prawnsImg },
    { id: 15, name: "Eggs", price: 30, unit: "6 pcs", image: eggsImg },
    { id: 16, name: "Chicken Liver", price: 90, unit: "250g", image: chickenLiverImg },
    { id: 17, name: "Crab", price: 200, unit: "250g", image: crabImg },
    { id: 18, name: "Pork", price: 160, unit: "250g", image: porkImg },
  ];

  /* ================= STATE ================= */
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  /* ================= ADD TO CART ================= */
  const addToCart = (item) => {
    const existing = cart.find(c => c.id === item.id);

    if (existing) {
      setCart(
        cart.map(c =>
          c.id === item.id ? { ...c, qty: c.qty + 1 } : c
        )
      );
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  /* ================= TOTAL ================= */
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  /* ================= PAY BILL ================= */
  const payBill = async () => {
    if (cart.length === 0) return;

    setLoading(true);
    try {
      const res = await fetch("http://localhost:8081/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map(i => ({
            productName: i.name,
            price: i.price,
            quantity: i.qty,
          })),
        }),
      });

      const order = await res.json();
      setCart([]);

      navigate("/payment/create", {
        state: { orderId: order.id, amount: totalAmount },
      });
    } catch {
      alert("Order failed ❌");
    } finally {
      setLoading(false);
    }
  };

  /* ================= UI ================= */
  return (
    <div className="home-container">
      <h1 className="home-title">🛒 Daily Fresh Mart</h1>

      {/* VEG */}
      <h2 className="section-title veg">🥬 Fresh Vegetables</h2>
      <div className="product-grid">
        {vegItems.map(item => (
          <div className="product-card veg-card" key={item.id}>
            <img src={item.image} alt={item.name} className="product-image" />
            <h3>{item.name}</h3>
            <p>₹{item.price} / {item.unit}</p>
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>

      {/* NON-VEG */}
      <h2 className="section-title nonveg">🍗 Fresh Non-Veg</h2>
      <div className="product-grid">
        {nonVegItems.map(item => (
          <div className="product-card nonveg-card" key={item.id}>
            <img src={item.image} alt={item.name} className="product-image" />
            <h3>{item.name}</h3>
            <p>₹{item.price} / {item.unit}</p>
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>

      {/* CART */}
      <div className="cart-box">
        <h2>🧾 Bill Summary</h2>

        {cart.length === 0 ? (
          <p className="empty-cart">No items added</p>
        ) : (
          <>
            {cart.map(item => (
              <div className="cart-item" key={item.id}>
                <span>{item.name} × {item.qty}</span>
                <span>₹{item.price * item.qty}</span>
              </div>
            ))}

            <hr />

            <div className="cart-total">
              <strong>Total</strong>
              <strong>₹{totalAmount}</strong>
            </div>

            <button
              className="pay-btn"
              onClick={payBill}
              disabled={loading}
            >
              {loading ? "Processing..." : "Pay Bill"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
