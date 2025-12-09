import React from "react";
import "./FederalGovernment.css";

import governmentIllustration from "../assets/government.jpg";
import defenseLogo from "../assets/defense.jpg";
import dojLogo from "../assets/justice.png";
import usafLogo from "../assets/airforce.png";
import doeLogo from "../assets/energy.jpg";
import dlaLogo from "../assets/logistics.png";

const agencies = [
  { name: "United States Department of Defense (DoD)", logo: defenseLogo },
  { name: "Department of Justice (DOJ)", logo: dojLogo },
  { name: "United States Air Force (USAF)", logo: usafLogo },
  { name: "Department of Energy (DOE)", logo: doeLogo },
  { name: "Defense Logistics Agency (DLA)", logo: dlaLogo },
];

const FederalGovernment = () => {
  return (
    <div className="federal-page">
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>About Us – Government & Federal</h1>
          <p>
            ZA I INC., headquartered in Austin, TX, is a leading IT and Cybersecurity solutions provider with 15+ years of experience supporting mission-critical environments across U.S. Federal Government and enterprise sectors.
          </p>
        </div>
        <div className="hero-image">
          <img src={governmentIllustration} alt="Government IT Solutions" />
        </div>
      </section>

      {/* Who We Are */}
      <section className="info-section">
        <h2>Who We Are</h2>
        <p>
          At ZA I INC., we combine technical precision with forward-thinking innovation. Our mission is to empower agencies and organizations with modern, secure, and reliable technology ecosystems.
        </p>
      </section>

      {/* Expertise */}
      <section className="expertise section">
        <h2>Our Expertise</h2>

        <div className="expertise-grid">

          <div className="expertise-card">
            <i className="fas fa-shield-alt expertise-icon"></i>
            <h3>Cybersecurity Services</h3>
            <p>Threat detection, vulnerability management, monitoring, SOC support and Zero-Trust security.</p>
          </div>

          <div className="expertise-card">
            <i className="fas fa-server expertise-icon"></i>
            <h3>IT Infrastructure</h3>
            <p>IT modernization, cloud migration, networking and enterprise IT solutions.</p>
          </div>

          <div className="expertise-card">
            <i className="fas fa-robot expertise-icon"></i>
            <h3>AI & Automation</h3>
            <p>AI-driven analytics, workflow automation and predictive intelligence systems.</p>
          </div>

          <div className="expertise-card">
            <i className="fas fa-laptop expertise-icon"></i>
            <h3>Hardware & Software</h3>
            <p>Enterprise-grade hardware, licensed software and scalable cloud solutions.</p>
          </div>

        </div>
      </section>

      {/* Trusted Agencies */}
      <section className="agencies-alt">
        <h2>Trusted by Leading U.S. Government Agencies</h2>
        <p>ZA I INC. proudly supports some of the nation’s most critical federal missions.</p>

        <div className="agencies-grid-alt">
          {agencies.map((agency, index) => (
            <div className="agency-card-alt" key={index}>
              <img src={agency.logo} alt={agency.name} />
              <p>{agency.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Commitment */}
      <section className="info-section">
        <h2>Our Commitment</h2>
        <p>
          We prioritize security, performance and accountability. From cybersecurity frameworks to AI systems, ZA I INC. is committed to excellence.
        </p>
      </section>
    </div>
  );
};

export default FederalGovernment;
