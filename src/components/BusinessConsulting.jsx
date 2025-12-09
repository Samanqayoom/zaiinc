import React from "react";
import "./BusinessConsulting.css";

const consultingData = [
  {
    title: "Overview",
    iconClass: "fas fa-chart-line",
    color: "red", // Blue
    description:
      "ZA I INC. brings global expertise in business consulting, analytics, and technology strategy to help organizations translate vision into measurable performance.",
    points: [
      "Interpretive consulting models that enable data-driven transformation",
      "Agile implementation of innovative solutions",
      "Action-oriented strategies that deliver faster, smarter execution"
    ]
  },
  {
    title: "Federal Consulting",
    iconClass: "fas fa-university",
    color: "#facc15", // Yellow
    description:
      "Specialized consulting services to U.S. Federal Government agencies, aligning every engagement with FAR, DFARS, and NIST compliance standards.",
    points: [
      "Federal contracting and acquisition compliance",
      "Program and project governance",
      "Data security and cloud readiness",
      "Digital modernization roadmaps",
      "Risk management and performance optimization"
    ]
  },
  {
    title: "GSA MAS Consulting",
    iconClass: "fas fa-clipboard-check",
    color: "blue", // Green
    description:
      "As trusted advisors in GSA Multiple Award Schedule (MAS) processes, ZA I INC. supports businesses in navigating the complexities of federal procurement.",
    points: [
      "GSA Schedule application and modification support",
      "FAR, GSAR, and TAA compliance",
      "Price proposal analysis and negotiation assistance",
      "SAM.gov and eOffer/eMod system management",
      "Post-award maintenance and audit readiness"
    ]
  }
];

const BusinessConsulting = () => {
  return (
    <div className="business-consulting-page">
      <h1 className="bc-main-heading">Business Consulting</h1>

      <div className="bc-cards-container">
        {consultingData.map((item, index) => (
          <div className="bc-card" key={index}>
            {/* Icon with color */}
            <div className="bc-icon" style={{ color: item.color }}>
              <i className={item.iconClass}></i>
            </div>

            <h2>{item.title}</h2>
            <p className="bc-card-desc">{item.description}</p>

            <ul>
              {item.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BusinessConsulting;
