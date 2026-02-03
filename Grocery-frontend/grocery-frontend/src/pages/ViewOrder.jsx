import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./ViewOrder.css";

export default function ViewOrder() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8081/api/orders/${id}`)
      .then(res => res.json())
      .then(data => setOrder(data));
  }, [id]);

  if (!order) {
    return <p className="view-order-loading">Loading...</p>;
  }

  return (
    <div className="view-order-container">
      <h2 className="view-order-title">Order #{order.id}</h2>

      <div className="view-order-card">
        {order.items.map(item => (
          <div className="view-order-item" key={item.id}>
            <span>{item.productName} × {item.quantity}</span>
            <span>₹{item.subtotal}</span>
          </div>
        ))}

        <div className="view-order-total">
          Total: ₹{order.totalAmount}
        </div>
      </div>
    </div>
  );
}
