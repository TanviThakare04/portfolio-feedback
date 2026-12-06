
import React, { useState } from "react";
import ThankYou from "./ThankYou";

function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Validate form fields
  const validateForm = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setSubmitted(true);

      // Reset form fields
      setFormData({
        name: "",
        email: "",
        message: ""
      });

      setErrors({});
    }
  };

  // Show thank-you component
  if (submitted) {
    return (
      <ThankYou
        onBack={() => setSubmitted(false)}
      />
    );
  }

  return (
    <div className="feedback-container">
      <h2>Get In Touch</h2>
      <p>We would love to hear from you!</p>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && (
          <span className="error">{errors.name}</span>
        )}

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && (
          <span className="error">{errors.email}</span>
        )}

        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          rows="5"
        />
        {errors.message && (
          <span className="error">{errors.message}</span>
        )}

        <button type="submit">
          Submit Feedback
        </button>

      </form>
    </div>
  );
}

export default FeedbackForm;
