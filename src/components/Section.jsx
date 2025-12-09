import { useRef, useEffect } from "react";
import React from "react";
import "./Section.css";

// Images import
import firstPic from "../assets/firstpic.jpg";
import thirdPic from "../assets/3rdpic.jpg";
import thirdPic2 from "../assets/3rd.jpg";
import fourthPic from "../assets/4pic.jpg";

import microsoftLogo from "../assets/microsoft.png";
import awsLogo from "../assets/aws.png";
import cloudLogo from "../assets/cloud.png";
import ciscoLogo from "../assets/cisco.png";

import defenseLogo from "../assets/defense.jpg";
import dojLogo from "../assets/justice.png";
import usafLogo from "../assets/airforce.png";
import doeLogo from "../assets/energy.jpg";
import dlaLogo from "../assets/logistics.png";


import companyIllustration from "../assets/choose.jpg";

const businessServices = [
  {
    iconClass: "fas fa-shield-alt",
    iconColor: "#ef4444", // Cybersecurity - Red
    title: "Cybersecurity Services",
    description: "End-to-end protection with advanced threat detection and compliance aligned with FAR/DFARS, NIST 800-171, and CMMC."
  },
  {
    iconClass: "fas fa-headset",
    iconColor: "#22c55e", // IT Consultation - Green
    title: "IT Consultation & Managed Services",
    description: "Strategic technology advisory and long-term IT management to optimize your operations efficiently."
  },
  {
    iconClass: "fas fa-robot",
    iconColor: "#8b5cf6", // AI & Data - Purple
    title: "AI & Data Intelligence Solutions",
    description: "Harnessing AI, Machine Learning, and Data Science to drive smarter decisions and operational excellence."
  },
  {
    iconClass: "fas fa-cloud",
    iconColor: "#0ea5e9", // Cloud - Sky Blue
    title: "Cloud & System Integration",
    description: "Hybrid and multi-cloud infrastructures with seamless deployment ensuring agility and reliability."
  },
  {
    iconClass: "fas fa-code",
    iconColor: "#6366f1", // Development - Indigo
    title: "Website & Application Development",
    description: "High‑performance web, mobile, and enterprise software built for scalability and engagement."
  },
  {
    iconClass: "fas fa-box-open",
    iconColor: "#f97316", // Hardware / Reselling - Orange
    title: "Hardware & Software Reselling",
    description: "Trusted supplier of enterprise‑grade hardware, licenses, and cloud technologies."
  },
  {
    iconClass: "fas fa-bolt",
    iconColor: "#facc15", // Fast Delivery - Yellow
    title: "Fast Delivery",
    description: "Quick turnaround time with proper planning."
  },
  {
    iconClass: "fas fa-life-ring",
    iconColor: "#22c55e", // 24/7 Support - Green
    title: "Support",
    description: "24/7 support for all your technical needs."
  }
];


const agencies = [
  { name: "United States Department of Defense (DoD)", logo: defenseLogo },
  { name: "Department of Justice (DOJ)", logo: dojLogo },
  { name: "United States Air Force (USAF)", logo: usafLogo },
  { name: "Department of Energy (DOE)", logo: doeLogo },
  { name: "Defense Logistics Agency (DLA)", logo: dlaLogo },
];

const Section = () => {
  const gridRef = useRef(null);

  const scrollNext = () => {
  if (gridRef.current) {
    const maxScrollLeft = gridRef.current.scrollWidth - gridRef.current.clientWidth;
    if (gridRef.current.scrollLeft + gridRef.current.offsetWidth / 3 >= maxScrollLeft) {
      // agar end pe pohanch gaye, dobara start se scroll karo
      gridRef.current.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      gridRef.current.scrollBy({ left: gridRef.current.offsetWidth / 3, behavior: "smooth" });
    }
  }
};


  const scrollPrev = () => {
    if (gridRef.current) {
      gridRef.current.scrollBy({ left: -gridRef.current.offsetWidth / 2, behavior: "smooth" });
    }
  };

  // Auto-slide
  useEffect(() => {
  const interval = setInterval(() => {
    if (gridRef.current) {
      const maxScrollLeft = gridRef.current.scrollWidth - gridRef.current.clientWidth;
      // Agar end pe pahunch gaye, dobara start pe scroll karo
      if (gridRef.current.scrollLeft >= maxScrollLeft) {
        gridRef.current.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        gridRef.current.scrollBy({ left: gridRef.current.offsetWidth / 3, behavior: "smooth" });
      }
    }
  }, 3000); // 3 sec interval
  return () => clearInterval(interval);
}, []);


  return (
    <>
      {/* About Us Short Section */}
     <section className="about-home-alt section-alt">
  <div className="about-container-alt">
    <div className="about-text-alt">
      <h2>About ZA I INC.</h2>
      <p>
        ZA I INC., headquartered in Austin, TX, is a global technology company delivering advanced IT, cybersecurity, 
        and digital transformation services across the USA, UK, UAE, and Pakistan.
      </p>
      <a href="/about-us" className="btn-secondary-alt">Learn More</a>
    </div>
  </div>
</section>


      {/* Services Overview Section */}
    

    <section id="business-services" className="business-services-section">
      <h2 className="business-section-title">Our Services</h2>

      <div className="business-services-grid">
        {businessServices.map((service, idx) => (
          <div className="business-service-card" key={idx}>
            <div className="business-service-icon">
              <i className={service.iconClass} style={{ color: service.iconColor }}></i>
            </div>
            <h3 className="business-service-title">{service.title}</h3>
            <p className="business-service-text">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
      {/* Portfolio / Projects Section */}
      <section className="portfolio section">
        <h2 className="section-title">Recent Projects</h2>

        <div className="portfolio-wrapper">
          <div className="portfolio-nav">
            <button onClick={scrollPrev} className="prev">&#10094;</button>
            <button onClick={scrollNext} className="next">&#10095;</button>
          </div>

          <div className="portfolio-grid" ref={gridRef}>
            <div className="portfolio-item">
              <img src={firstPic} alt="AI Automation System" />
              <h3>AI Automation System</h3>
              <p>Implemented intelligent automation for business processes using AI and machine learning, improving efficiency and accuracy.</p>
            </div>
            <div className="portfolio-item">
              <img src={thirdPic} alt="Enterprise Cybersecurity Deployment" />
              <h3>Enterprise Cybersecurity Deployment</h3>
              <p>Deployed enterprise-level cybersecurity solutions ensuring compliance with industry standards and safeguarding sensitive data.</p>
            </div>
            <div className="portfolio-item">
              <img src={thirdPic2} alt="Federal Contracting Portal" />
              <h3>Federal Contracting Portal</h3>
              <p>Developed a secure and scalable portal for federal contractors, streamlining operations and improving user experience.</p>
            </div>
            <div className="portfolio-item">
              <img src={fourthPic} alt="Cloud Migration for Enterprises" />
              <h3>Cloud Migration for Enterprises</h3>
              <p>Successfully migrated enterprise infrastructure to the cloud, ensuring minimal downtime and enhanced operational agility.</p>
            </div>
          </div>
        </div>
      </section>

       {/* Trusted Agencies */}
      <section className="agencies section">
        <h2>Trusted by Leading U.S. Government Agencies</h2>
        <p>ZA I INC. proudly supports some of the nation’s most critical federal missions.</p>
        <div className="agencies-grid">
          {agencies.map((agency, index) => (
            <div className="agency-card" key={index}>
              <img src={agency.logo} alt={agency.name} />
              <p>{agency.name}</p>
            </div>
          ))}
        </div>
      </section>

       {/* Partners Section */}
      <section className="partners section">
        <h2 className="section-title">Our Technology Partners</h2>
        <div className="partners-grid">
          <div className="partner-logo"><img src={microsoftLogo} alt="Microsoft Logo" /></div>
          <div className="partner-logo"><img src={awsLogo} alt="AWS Logo" /></div>
          <div className="partner-logo"><img src={cloudLogo} alt="Google Cloud Logo" /></div>
          <div className="partner-logo"><img src={ciscoLogo} alt="Cisco Logo" /></div>
        </div>
      </section>

            {/* Why Choose Us Section */}
      <section className="why-choose-us section">
        <div className="why-container">
          <div className="why-text">
            <h2>Why Choose Us?</h2>
            <p>
              We provide expert web solutions at honest prices, tailored to your business needs.
              We listen to your requirements and select the best solution that fits perfectly.
              We care for your business as our own and help you reach its full potential.
            </p>
            
          </div>
        </div>
      </section>
     <section className="cta">
  <div className="cta-card">
    <div className="cta-content">
      <h2>Have a Project on mind?</h2>
      <p>We can help you bring your ideas to life. Let’s talk about what we can build and raise together.</p>
      <a href="/contact" className="btn-primary btn11">Get in Touch</a>
    </div>
    <div className="cta-image">
      <img src={companyIllustration} alt="Project Illustration" />
    </div>
  </div>

  {/* New Description inside same blue background */}
  <div className="cta-description">
    <h3 className="cta-desc-heading">Let us together build a flourishing business</h3>
    <p className="cta-desc-text">
      When connected with us, you aren’t growing your business alone. We have your back and put in our best to contribute to the growth of your entire team and organization. So, if you are looking for the right agency that’ll help you build a good online presence and bring in more conversions and revenue, we are right here!
    </p>
  </div>
</section>




     

      {/* Your Trusted Partners Section */}
<section className="trusted-partners section">
  <div className="trusted-container">
    {/* Left Side Heading */}
    <div className="trusted-heading">
      <h3>Your Trusted Partners</h3>
      <h2>Highly Motivated Team with Innovative Ideas</h2>
    </div>

    {/* Right Side Paragraph */}
    <div className="trusted-text">
      <p>
        We love what we do and therefore come up with the best possible solutions to help you set and grow online quickly. 
        We are your trusted partners you can count on.
      </p>
    </div>
  </div>

  {/* Images Row */}
  <div className="trusted-images">
    <img src={require("../assets/11.jpg")} alt="Trusted 1" />
    <img src={require("../assets/22.jpg")} alt="Trusted 2" />
    <img src={require("../assets/33.jpg")} alt="Trusted 3" />
  </div>
</section>


    </>
  );
};

export default Section;
