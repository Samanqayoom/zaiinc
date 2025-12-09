import React, { useState } from "react";
import "./ContactUs.css";
import contactIllustration from "../assets/blak.jpg";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill all required fields!");
      return;
    }
    alert("Thank you! Your message has been sent.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="contact-page">

      <h1>Contact Us</h1>
      <p>Have questions? Reach out to us and we will get back to you shortly.</p>

      <div className="contact-content">
          {/* Right: Image */}
        <div className="contact-image">
          <img src={contactIllustration} alt="Contact Us" />
        </div>
        {/* Left: Form */}
        
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name <span>*</span>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email <span>*</span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Subject
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
            />
          </label>

          <label>
            Message <span>*</span>
            <textarea
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </label>

          <button type="submit">Send Message</button>
        </form>

      
      </div>
    </div>
  );
};

export default ContactUs;
