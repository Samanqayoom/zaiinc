import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Section from "./components/Section";
import AboutUs from "./components/AboutUs";
import BusinessSolutions from "./components/BusinessSolutions";
import FederalGovernment from "./components/FederalGovernment";
import Footer from "./components/Footer";
import ContactUs from "./components/ContactUs";
import DigitalTransformation from "./components/DigitalTransformation";
import BusinessConsulting from "./components/BusinessConsulting";
import BusinessProcessReEngineering from "./components/BusinessProcessReEngineering";
import BusinessProcessAutomation from "./components/BusinessProcessAutomation";
import SapBusinessOne from "./components/SapBusinessOne";
import ITServices from "./components/ITServices";
import BusinessITSupport from "./components/BusinessITSupport";
import Privacy from "./components/Privacy";
import CookieBanner from "./components/CookieBanner"; // <-- Import CookieBanner

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Section />
            </>
          }
        />

        {/* Other Pages */}
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/services" element={<BusinessSolutions />} />
        <Route path="/federal-government" element={<FederalGovernment />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/solutions/digital-transformation" element={<DigitalTransformation />} />
        <Route path="/solutions/business-consulting" element={<BusinessConsulting />} />
        <Route path="/solutions/bpr" element={<BusinessProcessReEngineering />} />
        <Route path="/solutions/bpa" element={<BusinessProcessAutomation />} />
        <Route path="/solutions/sap-erp" element={<SapBusinessOne />} />
        <Route path="/solutions/it-services" element={<ITServices />} />
        <Route path="/solutions/it-support" element={<BusinessITSupport />} />
        <Route path="/privacy-policy" element={<Privacy />} />
      </Routes>

      {/* Footer */}
      <Footer />

      {/* Cookie Banner - Global */}
      <CookieBanner /> {/* <-- Ye har page pe show hoga jab tak user accept/reject na kare */}
    </Router>
  );
}

export default App;
