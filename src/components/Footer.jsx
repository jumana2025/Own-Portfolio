import React from "react";
import { motion as Motion } from "framer-motion";
import { socialLinks } from "../data/socialLinks";

const quickLinks = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

const services = ["Web Development", "Responsive Design", "UI Development", "Creative Technology"];

export default function Footer() {
  return (
    <footer className="site-footer">
      <Motion.div
        className="footer-main"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.12 } },
        }}
      >
        <Motion.div
          className="footer-brand-block"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
          }}
        >
          <a className="footer-brand" href="#home">JUMANAP<span>.</span>IN</a>
          <p>Thoughtful digital experiences, built with care and a little curiosity.</p>
          <a className="footer-contact-link" href="#contact">Have a project in mind? <span aria-hidden="true">↗</span></a>
        </Motion.div>

        <Motion.div
          className="footer-column"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
          }}
        >
          <h2>Explore</h2>
          {quickLinks.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </Motion.div>

        <Motion.div
          className="footer-column"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
          }}
        >
          <h2>What I do</h2>
          {services.map((service) => <span key={service}>{service}</span>)}
        </Motion.div>

        <Motion.div
          className="footer-column footer-social-column"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
          }}
        >
          <h2>Connect</h2>
          <div className="footer-social-icons">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                {React.createElement(Icon, { size: 16, "aria-hidden": true })}
              </a>
            ))}
          </div>
          <a href="mailto:jumana.edv@gmail.com"><span className="footer-github-mark" aria-hidden="true">@</span> Email</a>
        </Motion.div>
      </Motion.div>

      <Motion.div
        className="footer-bottom"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
      >
        <span>© {new Date().getFullYear()} Jumanap.in All rights reserved.</span>
        <a href="#home">Back to top <span aria-hidden="true">↗</span></a>
        <span>Designed & built with intention.</span>
      </Motion.div>
    </footer>
  );
}
