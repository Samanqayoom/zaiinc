import React from "react";
import "./SapBusinessOne.css";

const sapSections = [
  {
    title: "01. SAP Business One Solution Design & Implementation (On-Premise or Cloud)",
    iconClass: "fas fa-project-diagram",
    iconColor: "#38bdf8", // Blue → Solution / Implementation
    description: [
      "ZA I INC. offers comprehensive SAP Business One implementation services, available for both on-premise and cloud deployments. Our team delivers customized system architecture, integration, and configuration to ensure maximum efficiency with minimal licensing overhead.",
      "We focus on designing solutions that achieve optimal performance using the most cost-effective SAP user configuration, reducing expenses without compromising functionality.",
      "Our in-house developers also create custom extensions, add-ons, and utilities tailored to your business requirements — enhancing the capabilities of SAP Business One to fit your organization perfectly."
    ],
    highlight: "Fast implementation. Seamless integration. Exceptional performance."
  },
  {
    title: "02. Post-Implementation Support & SLA Services",
    iconClass: "fas fa-headset",
    iconColor: "#22c55e", // Green → Support / SLA
    description: [
      "At ZA I INC., our partnership doesn’t end after deployment — it begins there.",
      "We provide Post-Implementation Support through structured Service Level Agreements (SLAs) designed to maintain system stability, performance, and user satisfaction.",
      "Our dedicated support teams monitor, maintain, and optimize your SAP Business One environment, ensuring your operations run smoothly 24/7. We tailor every SLA to your organization’s specific needs — offering proactive support, rapid issue resolution, and continuous performance tuning."
    ],
    highlight: "We go the extra mile — so your operations never miss a step."
  },
  {
    title: "03. Managed Services for SAP Business One",
    iconClass: "fas fa-cogs",
    iconColor: "#facc15", // Yellow → Management / Operations
    description: [
      "Our Managed Services offering ensures that your ERP system continues to evolve with your business. We provide flexible engagement models — including staggered deployment fees, monthly management plans, and comprehensive maintenance packages — designed to align with your financial and operational goals.",
      "With ZA I INC. managing your ERP ecosystem, you can focus on strategic growth while we ensure reliability, security, and optimization at every stage."
    ],
    highlight: "Your success is our commitment — we invest in your growth."
  },
  {
    title: "04. SAP Business One Expert Resources",
    iconClass: "fas fa-user-tie",
    iconColor: "#a855f7", // Purple → Expertise / Professionals
    description: [
      "ZA I INC. provides access to a team of certified SAP Business One professionals, available for project-based support, system optimization, or emergency assistance.",
      "Whether you need additional expertise during peak demand or long-term augmentation for your IT team, our skilled professionals deliver dependable, high-quality results at competitive rates."
    ],
    highlight: "Experienced. Certified. Reliable — we’re your trusted SAP support partner."
  }
];

const SapBusinessOne = () => {
  return (
    <div className="sap-page">
      <h1 className="sap-main-heading">SAP Business One ERP Solutions</h1>

      {sapSections.map((section, index) => (
        <div className="sap-card" key={index}>
          <div className="sap-icon" style={{ color: section.iconColor }}>
            <i className={section.iconClass}></i>
          </div>
          <h2 className="sap-card-heading">{section.title}</h2>
          {section.description.map((para, i) => (
            <p key={i} className="sap-card-paragraph">{para}</p>
          ))}
          <p className="sap-card-highlight">{section.highlight}</p>
        </div>
      ))}

      <p className="sap-footer-text">
        <strong>
          ZA I INC. Inc. — Delivering Intelligent ERP Solutions That Drive Growth, Efficiency, and Innovation.
        </strong>
      </p>
    </div>
  );
};

export default SapBusinessOne;
