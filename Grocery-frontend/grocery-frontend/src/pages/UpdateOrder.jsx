import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./UpdateOrder.css";

export default function UpdateOrder() {
  const { id } = useParams();
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8081/api/orders/${id}`)
      .then(res => res.json())
      .then(data => setItems(data.items));
  }, [id]);

  const updateOrder = async () => {
    await fetch(`http://localhost:8081/api/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });
    alert("Order updated ✅");
  };

  return (
    <div className="update-order-container">
      <h2 className="update-order-title">Update Order #{id}</h2>

      <div className="update-order-card">
        {items.map((item, index) => (
          <div className="update-item-row" key={index}>
            <span>{item.productName}</span>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => {
                const updated = [...items];
                updated[index].quantity = Number(e.target.value);
                setItems(updated);
              }}
            />
          </div>
        ))}

        <button className="update-btn" onClick={updateOrder}>
          Update Order
        </button>
      </div>
    </div>
  );
}
