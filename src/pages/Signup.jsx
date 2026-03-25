import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Card from "../components/Card";
import Button from "../components/Button";
import { useAuth } from "../contexts/AuthContext";
import "./Login.css";

export default function Signup() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.email) nextErrors.email = "Email is required.";
    else if (!emailRegex.test(formData.email))
      nextErrors.email = "Please enter a valid email.";
    if (!formData.password) nextErrors.password = "Password is required.";
    else if (formData.password.length < 6)
      nextErrors.password = "Password should be at least 6 chars.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");
    if (!validate()) return;
    setLoading(true);
    signup({ email: formData.email, password: formData.password })
      .then(() => {
        setLoading(false);
        setMessage("Signup successful. Redirecting...");
        setTimeout(() => navigate("/"), 800);
      })
      .catch((error) => {
        setLoading(false);
        setMessage(error.message || "Signup failed. Try again.");
      });
  };

  return (
    <section className="login-page">
      <Card title="Create Account">
        <form className="login-form" onSubmit={handleSubmit}>
          <Input
            label="Email"
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            required
          />
          <Input
            label="Password"
            type="password"
            name="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            required
          />
          <Button type="submit" loading={loading}>
            Sign up
          </Button>
          {message && (
            <div
              className="alert-error"
              style={{
                marginTop: "1rem",
                backgroundColor: "#ecfdf5",
                borderColor: "#34d399",
                color: "#065f46",
              }}
            >
              {message}
            </div>
          )}
          <p className="auth-link">
            Already have an account? <a href="/login">Login</a>
          </p>
        </form>
      </Card>
    </section>
  );
}
