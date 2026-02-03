import { useEffect, useState } from "react";

export default function PaymentList() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8081/api/payments/getAllPayements")
      .then(res => res.json())
      .then(data => setPayments(data));
  }, []);

  return (
    <div>
      <h2>All Payments</h2>

      {payments.map(p => (
        <div key={p.id} style={{ borderBottom: "1px solid #ccc" }}>
          <p>Payment ID: {p.id}</p>
          <p>Order ID: {p.orderId}</p>
          <p>Amount: ₹{p.amount}</p>
          <p>Status: {p.paymentStatus}</p>
          <p>Method: {p.paymentMethod}</p>
          <p>Gateway: {p.gateway}</p>
        </div>
      ))}
    </div>
  );
}
