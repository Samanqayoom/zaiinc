import React from "react";
import "./ITServices.css";

const ITServices = () => {
  return (
    <div className="itfull-page">

      <h1 className="main-heading">IT Services</h1>

      {/* DIGITAL MARKETING */}
      <section className="section-block">
        <h2>Digital Marketing</h2>

        <div className="card-grid">
          <div className="card-box">
            <i className="fa fa-search card-icon"></i>
            <h3>SEO Agency</h3>
            <p>Keyword Research, On-Page SEO, Technical SEO, Backlinks, Local SEO, Performance Tracking</p>
          </div>

          <div className="card-box">
            <i className="fa fa-bullhorn card-icon"></i>
            <h3>Digital Marketing Agency</h3>
            <p>SEO, Social Media, Google Ads, Brand Building, Reputation Management</p>
          </div>

          <div className="card-box">
            <i className="fa fa-hand-pointer card-icon"></i>
            <h3>PPC Advertising</h3>
            <p>Google Ads, High-ROI Campaigns, A/B Testing, Remarketing</p>
          </div>

          <div className="card-box">
            <i className="fa fa-layer-group card-icon"></i>
            <h3>White Label Services</h3>
            <p>SEO, PPC, Social Media, Web Support for Agencies</p>
          </div>
        </div>
      </section>

      {/* WEB DESIGN */}
      <section className="section-block">
        <h2>Web Design Services</h2>

        <div className="card-grid">
          <div className="card-box">
            <i className="fa fa-laptop card-icon"></i>
            <h3>Website Design & Development</h3>
            <p>Custom Design, Responsive UI, SEO Structure, Security</p>
          </div>

          <div className="card-box">
            <i className="fa fa-globe card-icon"></i>
            <h3>WordPress Website Design</h3>
            <p>Custom Themes, Plugins, CMS, WooCommerce Integration</p>
          </div>

          <div className="card-box">
            <i className="fa fa-envelope card-icon"></i>
            <h3>SMS Marketing</h3>
            <p>Bulk SMS, Targeted Campaigns, Automation, Analytics</p>
          </div>

          <div className="card-box">
            <i className="fa fa-server card-icon"></i>
            <h3>Website Hosting</h3>
            <p>Fast Servers, Cloud Hosting, Backup, High Uptime</p>
          </div>

          <div className="card-box">
            <i className="fa fa-cloud card-icon"></i>
            <h3>AWS Cloud Services</h3>
            <p>AWS Setup, Security, Monitoring, Cost Optimization</p>
          </div>

          <div className="card-box">
            <i className="fa fa-tools card-icon"></i>
            <h3>AMC (Annual Maintenance)</h3>
            <p>Updates, Security Checks, Performance Optimization, Support</p>
          </div>

          <div className="card-box">
            <i className="fa fa-lock card-icon"></i>
            <h3>SSL Certificates</h3>
            <p>HTTPS Setup, Encryption, SEO Boost, Trust Badge</p>
          </div>
        </div>
      </section>

      {/* ECOMMERCE */}
      <section className="section-block">
        <h2>E-Commerce Marketing</h2>

        <div className="card-grid">
          <div className="card-box">
            <i className="fa fa-tachometer-alt card-icon"></i>
            <h3>E-Commerce Optimization</h3>
            <p>Speed, SEO, CRO, UX Optimization, Mobile Friendly</p>
          </div>

          <div className="card-box">
            <i className="fa fa-shopping-cart card-icon"></i>
            <h3>Shopify Development</h3>
            <p>Custom Stores, App Integration, Conversion Optimization</p>
          </div>

          <div className="card-box">
            <i className="fa fa-cube card-icon"></i>
            <h3>Squarespace Solutions</h3>
            <p>Custom Design, Payments, Inventory, SEO Setup</p>
          </div>

          <div className="card-box">
            <i className="fa fa-store card-icon"></i>
            <h3>WooCommerce Services</h3>
            <p>Store Setup, Plugins, Payment Gateways, Maintenance</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ITServices;
