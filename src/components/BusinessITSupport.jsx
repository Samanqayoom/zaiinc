import React from "react";
import "./BusinessITSupport.css";

const services = [
  {
    iconClass: "fas fa-headset",
    iconColor: "#22c55e", // Green → 24/7 Support
    title: "24/7 Remote IT Support",
    description: [
      "Our responsive phone, email, and live chat support ensures that help is always just a click or call away. From software troubleshooting to network connectivity issues, our certified IT experts provide real-time assistance to resolve problems quickly and effectively."
    ],
    highlights: [
      "24/7 availability for urgent technical issues",
      "Instant access to experienced IT professionals",
      "Remote diagnostics and quick resolution workflows",
      "Continuous system monitoring for early problem detection"
    ]
  },
  {
    iconClass: "fas fa-server",
    iconColor: "#38bdf8", // Blue → Server / Network
    title: "Server & Network Support",
    description: [
      "ZA I INC. provides end-to-end server and network management to maintain performance, security, and business continuity. Our proactive approach minimizes downtime and maximizes reliability."
    ],
    highlights: [
      "Proactive server monitoring and maintenance",
      "Network optimization and real-time performance tracking",
      "Data protection through automated backup and disaster recovery",
      "Secure configurations for compliance and scalability"
    ]
  },
  {
    iconClass: "fas fa-tools",
    iconColor: "#facc15", // Yellow → On-site / Hands-on
    title: "On-Site IT Support",
    description: [
      "When your business needs hands-on technical expertise, our on-site IT engineers are available to provide direct assistance. We handle everything from hardware troubleshooting to complex network configurations, ensuring quick issue resolution."
    ],
    highlights: [
      "Immediate physical support for hardware and connectivity issues",
      "Solutions customized to your specific business environment",
      "Rapid response to minimize operational disruptions",
      "Annual Maintenance Contracts (AMC) available across the U.S. and U.K."
    ]
  },
  {
    iconClass: "fas fa-cloud",
    iconColor: "#0ea5e9", // Sky Blue → Cloud / Productivity
    title: "Microsoft 365 & Google Workspace Administration",
    description: [
      "Empower your workforce with expertly managed cloud productivity platforms. Our certified administrators handle the deployment, integration, and ongoing management of Microsoft 365 and Google Workspace environments."
    ],
    highlights: [
      "User account setup, access control, and license management",
      "Email, file-sharing, and collaboration tool optimization",
      "Data security, backup, and compliance management",
      "Tailored productivity configurations for teams of any size"
    ]
  },
  {
    iconClass: "fas fa-shield-alt",
    iconColor: "#ef4444", // Red → Cybersecurity / Protection
    title: "Cybersecurity Solutions",
    description: [
      "Safeguard your organization from modern digital threats with ZA I INC.’ cybersecurity suite. We deliver layered protection across networks, systems, and endpoints to ensure the confidentiality, integrity, and availability of your data."
    ],
    highlights: [
      "Network and endpoint security",
      "Security audits and vulnerability assessments",
      "Threat detection and intrusion prevention",
      "Continuous monitoring and compliance readiness"
    ]
  },
  {
    iconClass: "fas fa-database",
    iconColor: "#a78bfa", // Purple → Backup / Disaster Recovery
    title: "Cloud Backup & Disaster Recovery",
    description: [
      "We provide secure cloud-based backup and disaster recovery solutions that ensure business continuity even in the face of unexpected events."
    ],
    highlights: [
      "Automated, encrypted cloud backups",
      "Rapid recovery to minimize downtime",
      "Data retention compliant with industry standards",
      "Scalable storage options for growing organizations"
    ]
  },
  {
    iconClass: "fas fa-lightbulb",
    iconColor: "#facc15", // Yellow → Consulting / Strategy
    title: "IT Consulting & Strategy",
    description: [
      "Our IT Consulting and Strategy services help organizations align technology with business goals. We assess, plan, and implement scalable IT roadmaps that optimize performance while reducing costs."
    ],
    highlights: [
      "Comprehensive IT infrastructure assessment",
      "Development of tailored IT strategies",
      "Integration of emerging technologies and automation",
      "Long-term support for sustainable growth"
    ]
  }
];

const BusinessITSupport = () => {
  return (
    <div className="it-support-page">
      <h1 className="it-support-main-heading">
        Business IT Support – Secure, Scalable, Smart Solutions
      </h1>

      <div className="it-support-cards-container">
        {services.map((service, index) => (
          <div className="it-support-card" key={index}>
            <div className="it-support-icon" style={{ color: service.iconColor }}>
              <i className={service.iconClass}></i>
            </div>
            <h2 className="it-support-card-heading">{service.title}</h2>
            {service.description.map((desc, i) => (
              <p className="it-support-card-paragraph" key={i}>{desc}</p>
            ))}
            <ul className="it-support-card-highlights">
              {service.highlights.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="it-support-footer-text">
        <strong>
          ZA I INC. Inc. — Your Trusted Partner for Secure, Scalable, and Smart IT Solutions.
        </strong>
      </p>
    </div>
  );
};

export default BusinessITSupport;
