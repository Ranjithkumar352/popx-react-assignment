import { useState } from "react";
import { useNavigate } from "react-router-dom";

import MobileLayout from "../components/MobileLayout";
import InputField from "../components/InputField";
import Button from "../components/Button";
import "../styles/register.css";

const Register = () => {
  const navigate = useNavigate();

  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.email.trim() ||
      !formData.password.trim()
    ) {
      setError("Please fill all required fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");

    localStorage.setItem("user", JSON.stringify(formData));

    navigate("/account");
  };

  return (
    <MobileLayout>
      <div className="register-page">
        <h1>
          Create your
          <br />
          PopX account
        </h1>

        <InputField
          label="Full Name*"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Marry Doe"
        />

        <InputField
          label="Phone Number*"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="9876543210"
        />

        <InputField
          label="Email Address*"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="marry@gmail.com"
        />

        <InputField
          label="Password*"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter password"
        />

        <InputField
          label="Company Name"
          name="company"
          value={formData.company}
          onChange={handleChange}
          placeholder="ABC Pvt Ltd"
        />

        <div className="agency-section">
          <p>Are you an Agency?*</p>

          <label>
            <input
              type="radio"
              name="agency"
              value="Yes"
              checked={formData.agency === "Yes"}
              onChange={handleChange}
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="agency"
              value="No"
              checked={formData.agency === "No"}
              onChange={handleChange}
            />
            No
          </label>
        </div>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        <Button
          text="Create Account"
          className="primary-btn register-btn"
          onClick={handleSubmit}
        />
      </div>
    </MobileLayout>
  );
};

export default Register;