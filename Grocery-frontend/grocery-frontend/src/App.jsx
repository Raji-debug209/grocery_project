import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import OrderHistory from "./pages/OrderHistory";
import ViewOrder from "./pages/ViewOrder";
import UpdateOrder from "./pages/UpdateOrder";

/* ✅ FIXED IMPORT PATHS */
import CreatePayment from "./components/CreatePayment";
import PaymentSuccess from "./components/PaymentSuccess";
import RefundPayment from "./components/RefundPayment";
import PaymentList from "./components/PaymentList";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* Auth */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Main */}
        <Route path="/home" element={<Home />} />

        {/* Orders */}
        <Route path="/orders" element={<OrderHistory />} />
        <Route path="/orders/:id" element={<ViewOrder />} />
        <Route path="/orders/update/:id" element={<UpdateOrder />} />

        {/* Payments */}
        <Route path="/payment/create" element={<CreatePayment />} />
        <Route path="/payment/success" element={<PaymentSuccess />} />
        <Route path="/payment/refund" element={<RefundPayment />} />
        <Route path="/payments" element={<PaymentList />} />
      </Routes>
    </Router>
  );
}

export default App;
