import React from "react";
import "./AboutUs.css";
import companyIllustration from "../assets/about.jpg";

const leaders = [
  {
    name: "Fahad Pervaiz, PMP",
    title: "Founder & Chief Executive Officer",
    description: [
      "As the Founder and CEO of ZA I INC., Fahad Pervaiz leads with a vision rooted in innovation, strategic execution, and deep expertise in U.S. federal contracting.",
      "He has supported federal agencies through IT modernization, digital transformation, and compliant government contracting solutions, including roles with the Department of Education, Department of State, NASA SEWP, and multiple civilian agencies.",
      "Certified Project Management Professional (PMP), known for integrating technology, governance, and policy to deliver measurable outcomes."
    ],
    quote: "Leadership is not about managing technology — it’s about inspiring transformation through it."
  },
  {
    name: "Ali Ahmed",
    title: "Chief Technology Officer",
    description: [
      "As the CTO of ZA I INC., Ali Ahmed brings over seven years of leadership experience spanning federal procurement, contract management, operations, and strategic growth.",
      "He oversees the company’s operational ecosystem, leading departments across technology, design, procurement, development, and federal services.",
      "He has managed GSA Schedule lifecycle processes, federal agency relationships, pricing strategies, supplier management, and proposal development."
    ],
    quote: "Operational excellence is more than efficiency — it’s the art of turning strategy into sustainable performance."
  }
];


const AboutUs = () => {
  return (
    <div className="about-us-page">

      {/* About / Mission / Vision Section */}
      <section className="about-section">
        <div className="about-container">
          {/* Left: Text */}
          <div className="about-text">
            <h1>About Us</h1>
            <p>
              Headquartered in Austin, TX, with global operations in Pakistan, UK, and UAE, ZA I INC. Inc. is a leading IT and Digital Solutions provider with 15+ years of experience serving Commercial and Federal Government sectors. Our leadership team delivers expertise in IT modernization, cybersecurity, digital transformation, and enterprise innovation
            </p>

            <h2>Mission.</h2>
            <p>
               To empower businesses and government organizations to<br></br>
               embrace digital transformation confidently, leveraging <br>
               </br>technology to reduce costs, strengthen security, and <br></br>accelerate productivity.
            </p>

            <h2>Vision.</h2>
            <p>
To deliver not just technology, but transformative solutions<br></br>that 
enable organizations to operate securely, efficiently, and <br></br> intelligently in an ever-evolving digital landscape.</p>
          </div>

          {/* Right: Image */}
          <div className="about-image">
            <img src={companyIllustration} alt="Company" />
          </div>
        </div>
      </section>

      {/* Leadership Team */}

      <section className="leadership-section">
      <h1 className="leadership-main-heading">Our Leadership Team</h1>

      <div className="leadership-cards">
        {leaders.map((leader, index) => (
          <div className="leader-card" key={index}>
            <h2 className="leader-name">{leader.name}</h2>
            <h3 className="leader-title">{leader.title}</h3>
            {leader.description.map((desc, i) => (
              <p className="leader-description" key={i}>{desc}</p>
            ))}
            <p className="leader-quote">“{leader.quote}”</p>
          </div>
        ))}
      </div>
    </section>
      
    </div>
  );
};

export default AboutUs;
