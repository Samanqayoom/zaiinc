import React from "react";
import "./BusinessProcessAutomation.css";

const bpaData = [
  {
    iconClass: "fas fa-robot",
    color: "#a855f7", // Purple → Automation / AI / Tech
    title: "Overview",
    description: [
      "At ZA I INC. Inc., we understand that growth brings complexity — and automation is the key to managing that complexity efficiently. Our Business Process Automation (BPA) solutions empower organizations to streamline operations, enhance productivity, and achieve greater transparency across every business function.",
      "Using cutting-edge automation frameworks, we help clients maximize resource utilization while maintaining exceptional levels of accuracy, consistency, and performance. By automating repetitive and time-intensive tasks, we enable leaders to focus on strategy, innovation, and customer success."
    ]
  },
  {
    iconClass: "fas fa-cogs",
    color: "#38bdf8", // Blue → Process / Workflow
    title: "Our BPA Capabilities",
    list: [
      "Maintain operational continuity under market pressure",
      "Eliminate inefficiencies and reduce manual intervention",
      "Integrate processes across departments through centralized control systems",
      "Remove dependence on multiple scheduling and management tools"
    ]
  },
  {
    iconClass: "fas fa-chart-line",
    color: "#22c55e", // Green → Growth / Performance / Results
    title: "Tailored Solutions",
    description: [
      "Our BPA services are powered by intelligent automation tools and custom-developed solutions, allowing us to tailor automation systems to the unique operational needs of each organization — whether commercial or federal.",
      "At ZA I INC., we build scalable, future-ready automation ecosystems that enable businesses to operate proactively, efficiently, and securely — setting the foundation for long-term success."
    ]
  }
];

const BusinessProcessAutomation = () => {
  return (
    <div className="bpa-page">
      <h1 className="bpa-main-heading">Business Process Automation (BPA)</h1>

      <div className="bpa-cards-container">
        {bpaData.map((item, index) => (
          <div className="bpa-card" key={index}>
            <div className="bpa-icon" style={{ color: item.color }}>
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

      <p className="bpa-footer-text">
        <strong>ZA I INC. Inc. — Automate. Optimize. Accelerate.</strong>
      </p>
    </div>
  );
};

export default BusinessProcessAutomation;
