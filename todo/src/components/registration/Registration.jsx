import { useState } from "react";
import "./Registration.css";

export default function RegistrationForm() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const validate = () => {
    const newErrors = {};
    if (!form.username.trim()) newErrors.username = "Enter login";
    if (!form.email.includes("@")) newErrors.email = "invalid email";
    if (form.password.length < 6)
      newErrors.password = "must cointain at least 6 symbols";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    localStorage.setItem("login", form.username);
    localStorage.setItem("email", form.email);

    localStorage.setItem("user_full", JSON.stringify(form));

    setMessage("Success!");
    setForm({ username: "", email: "", password: "" });
    setErrors({});
  };

  return (
    <div className="reg-screen">
      <div className="reg-card">
        <h2 className="reg-title">Registration</h2>

        <form onSubmit={handleSubmit} className="reg-form" noValidate>
          <label className="reg-field">
            <input
              type="text"
              name="username"
              placeholder="Login"
              value={form.username}
              onChange={handleChange}
              className={`reg-input ${
                errors.username ? "reg-input--error" : ""
              }`}
            />
            {errors.username && (
              <div className="reg-error">{errors.username}</div>
            )}
          </label>

          <label className="reg-field">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className={`reg-input ${errors.email ? "reg-input--error" : ""}`}
            />
            {errors.email && <div className="reg-error">{errors.email}</div>}
          </label>

          <label className="reg-field">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className={`reg-input ${
                errors.password ? "reg-input--error" : ""
              }`}
            />
            {errors.password && (
              <div className="reg-error">{errors.password}</div>
            )}
          </label>

          <button type="submit" className="reg-button">
            Submit
          </button>
        </form>

        {message && <div className="reg-success">{message}</div>}
      </div>
    </div>
  );
}
