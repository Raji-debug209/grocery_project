import { useLocation, useNavigate } from "react-router-dom";
import "./Payment.css";

export default function PaymentSuccess() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <h3>Invalid Payment</h3>;

  const confirmSuccess = async () => {
    await fetch("http://localhost:8081/api/payments/success", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        paymentId: state.id,
        transactionId: "TXN" + Date.now(),
        gatewayOrderId: "GW" + Date.now(),
        response: "SUCCESS"
      })
    });

    navigate("/payments");
  };

  return (
    <div className="payment-container">
      <div className="payment-card success-box">
        <div className="success-icon">✅</div>
        <h2>Payment Successful</h2>
        <p>Amount Paid: ₹{state.amount}</p>

        <button className="payment-btn" onClick={confirmSuccess}>
          View Payments
        </button>
      </div>
    </div>
  );
}
