import { useState } from "react";

export default function RefundPayment() {
  const [refund, setRefund] = useState({
    paymentId: "",
    amount: ""
  });

  const handleChange = (e) => {
    setRefund({ ...refund, [e.target.name]: e.target.value });
  };

  const refundPayment = async () => {
    const response = await fetch("http://localhost:8081/api/payments/refund", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(refund)
    });

    const data = await response.json();
    alert("Refund initiated for payment ID " + data.paymentId);
  };

  return (
    <div>
      <h2>Refund Payment</h2>

      <input name="paymentId" placeholder="Payment ID" onChange={handleChange} />
      <input name="amount" placeholder="Refund Amount" onChange={handleChange} />

      <button onClick={refundPayment}>Initiate Refund</button>
    </div>
  );
}
