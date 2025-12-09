import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="overlay"></div>
      <div className="hero-text">
        <h1>
          Empowering Businesses Through <br />Technology
        </h1>
        <p>
          At ZA I INC., we combine innovation, precision, and accountability to help organizations thrive in a rapidly evolving digital world.<br />
          We don’t just deliver technology — we drive transformation, enabling businesses to unlock their full potential and achieve sustainable growth.<br />
          Our mission is to empower every client with solutions that are both strategic and impactful.
        </p>
        <a href="/services" className="btn-primary-alt">
          Our Services
        </a>
      </div>
    </section>
  );
};

export default Hero;
