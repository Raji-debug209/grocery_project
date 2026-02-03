import { useLocation, useNavigate } from "react-router-dom";
import "./Payment.css";

export default function CreatePayment() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return <h3 style={{ textAlign: "center" }}>No Order Found</h3>;
  }

  const { orderId, amount } = state;

  const createPayment = async (method) => {
    const res = await fetch("http://localhost:8081/api/payments/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orderId,
        amount,
        paymentMethod: method,
        gateway: "RAZORPAY"
      })
    });

    const payment = await res.json();

    navigate("/payment/success", { state: payment });
  };

  return (
    <div className="payment-container">
      <div className="payment-card">
        <h2 className="payment-title">💳 Payment</h2>

        <div className="payment-row">
          <span>Order ID</span>
          <strong>{orderId}</strong>
        </div>

        <div className="payment-row">
          <span>Total Amount</span>
          <strong>₹{amount}</strong>
        </div>

        <h4 className="payment-subtitle">Choose Payment Method</h4>

        <button
          className="payment-btn"
          onClick={() => createPayment("UPI")}
        >
          Pay via UPI
        </button>

        <button
          className="payment-btn"
          onClick={() => createPayment("CARD")}
        >
          Debit / Credit Card
        </button>

        <button
          className="payment-btn"
          onClick={() => createPayment("NETBANKING")}
        >
          Net Banking
        </button>

        <button
          className="payment-btn cod-btn"
          onClick={() => createPayment("COD")}
        >
          Cash on Delivery
        </button>
      </div>
    </div>
  );
}
