import { useEffect, useState } from "react";
import "./OrderHistory.css";

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8081/api/orders")
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  const deleteOrder = async (id) => {
    await fetch(`http://localhost:8081/api/orders/${id}`, {
      method: "DELETE",
    });
    setOrders(orders.filter(o => o.id !== id));
  };

  return (
    <div className="order-history-container">
      <h2 className="order-history-title">📦 Order History</h2>

      {orders.length === 0 && (
        <p className="empty-orders">No orders found</p>
      )}

      {orders.map(order => (
        <div className="order-card" key={order.id}>
          <h4 className="order-id">Order #{order.id}</h4>

          {order.items.map(item => (
            <div className="order-item" key={item.id}>
              <span>{item.productName} × {item.quantity}</span>
              <span>₹{item.subtotal}</span>
            </div>
          ))}

          <div className="order-total">
            Total: ₹{order.totalAmount}
          </div>

          <button
            className="cancel-btn"
            onClick={() => deleteOrder(order.id)}
          >
            Cancel Order
          </button>
        </div>
      ))}
    </div>
  );
}
