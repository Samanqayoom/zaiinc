import React from "react";
import "./BusinessProcessReEngineering.css";

const bprData = [
  {
    title: "Overview",
    iconClass: "fas fa-lightbulb",
    color: "yellow", // Blue → Ideas, innovation
    description: [
      "At ZA I INC. Inc., we help organizations unlock their full potential through radical business process redesign and data-driven innovation. Our Business Process Re-Engineering (BPR) services are designed to streamline operations, reduce inefficiencies, and align technology with strategic goals to deliver measurable improvements in performance and profitability.",
      "We combine Six Sigma methodology with advanced analytics to evaluate, reimagine, and optimize end-to-end processes — from strategy to execution. By applying a blend of operational consulting, digital transformation, and automation, we empower our clients to operate smarter, faster, and more efficiently."
    ]
  },
  {
    title: "Our Approach",
    iconClass: "fas fa-cogs",
    color: "blue", // Yellow → Processes, workflow
    list: [
      "Analyzing existing workflows to identify bottlenecks, redundancies, and improvement opportunities.",
      "Designing new process architectures that integrate technology, people, and performance metrics.",
      "Implementing change management frameworks that ensure smooth adoption and sustainable results.",
      "Leveraging analytics and AI to create continuous improvement cycles and long-term operational control."
    ]
  },
  {
    title: "Expert Team & Innovation",
    iconClass: "fas fa-users-cog",
    color: "#22c55e", // Green → Teamwork & growth
    description: [
      "At ZA I INC., our team of experts brings together industry knowledge, domain expertise, and strategic consulting to help clients understand customer needs, resolve core business challenges, and drive innovation. We enable organizations to transform insights into action — creating new products, services, and experiences that fuel dramatic business growth."
    ]
  }
];

const BusinessProcessReEngineering = () => {
  return (
    <div className="bpr-page">
      <h1 className="bpr-main-heading">Business Process Re-Engineering (BPR)</h1>

      <div className="bpr-cards-container">
        {bprData.map((item, index) => (
          <div className="bpr-card" key={index}>
            {/* Icon */}
            <div className="bpr-icon" style={{ color: item.color }}>
              <i className={item.iconClass}></i>
            </div>

            <h2>{item.title}</h2>

            {item.description &&
              item.description.map((desc, i) => <p key={i}>{desc}</p>)
            }

            {item.list && (
              <ul>
                {item.list.map((point, i) => <li key={i}>{point}</li>)}
              </ul>
            )}
          </div>
        ))}
      </div>

      <p className="bpr-footer-text">
        <strong>ZA I INC. Inc. — Redefining Processes. Re-Imagining Performance. Delivering Results.</strong>
      </p>
    </div>
  );
};

export default BusinessProcessReEngineering;
