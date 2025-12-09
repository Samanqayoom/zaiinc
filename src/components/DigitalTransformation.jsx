import React from "react";
import "./DigitalTransformation.css";

const sections = [
  {
    title: "Analog to Digital Transformation",
    icon: "fas fa-sync-alt",
    color: "#38bdf8", // Blue
    text: "At ZA I INC. Inc., we empower organizations to transition seamlessly from analog processes to the digital era. Through advanced tools, automation, and intelligent software platforms, we convert physical records into secure, accessible digital formats — enabling instant processing, simplified storage, and rapid data sharing with just a single click."
  },
  {
    title: "Why Say No to Hard Copies",
    icon: "fas fa-file-alt",
    color: "#facc15", // Yellow
    text: "Traditional paper-based systems — handwritten documents, physical binders, and fax transmissions — limit efficiency, accuracy, and collaboration. ZA I INC. replaces these outdated processes with intelligent digital workflow solutions that securely capture, organize, and transmit information in real time."
  },
  {
    title: "Data Digitization That Delivers Value",
    icon: "fas fa-database",
    color: "#8b5cf6", // Purple
    text: "Our Data Digitization Services transform critical business information into structured, searchable, and actionable digital assets. By digitizing your legacy records, we enhance data accessibility, accuracy, and visibility."
  },
  {
    title: "Go Green with Our Sustainable Digital Solutions",
    icon: "fas fa-leaf",
    color: "#22c55e", // Green
    text: "We help organizations reduce their environmental footprint by replacing paper-heavy workflows with intelligent digital ecosystems. Our paperless solutions minimize waste, reduce travel, and promote eco-friendly operations."
  }
];

const DigitalTransformation = () => {
  return (
    <div className="digital-transformation-page">

      <h1 className="dt-main-heading">
        Digital Transformation – Analog to Digitization
      </h1>

      {sections.map((item, index) => (
        <section className="dt-section card" key={index}>
          <div className="dt-icon" style={{ color: item.color }}>
            <i className={item.icon}></i>
          </div>

          <h2>{item.title}</h2>
          <p>{item.text}</p>
        </section>
      ))}

      <p className="dt-footer-text">
        ZA I INC. Inc. — Transform. Digitize. Sustain.
      </p>

    </div>
  );
};

export default DigitalTransformation;
