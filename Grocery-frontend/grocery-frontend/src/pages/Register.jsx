import { useState } from "react";
import "./Register.css";

export default function Register() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
  });

  const [registered, setRegistered] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    try {
      const response = await fetch("http://localhost:8081/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error("Registration failed");

      const data = await response.json();
      console.log("Saved User:", data);

      // ✅ Close form
      setRegistered(true);

    } catch (error) {
      console.error(error);
      alert("Error while registering user ❌");
    }
  };

  return (
    <div className="register-container">
      {!registered ? (
        <div className="register-card">
          <h2>Create Account</h2>

          <input name="firstName" placeholder="First Name" onChange={handleChange} />
          <input name="lastName" placeholder="Last Name" onChange={handleChange} />
          <input name="email" placeholder="Email" onChange={handleChange} />
          <input name="phone" placeholder="Phone Number" onChange={handleChange} />
          <input name="password" placeholder="Password" onChange={handleChange} />

          <button onClick={handleRegister}>Register</button>
        </div>
      ) : (
        <h3 className="success-msg">🎉 Registration Successful!</h3>
      )}
    </div>
  );
}
