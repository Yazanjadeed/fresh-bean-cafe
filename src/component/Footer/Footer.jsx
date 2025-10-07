// components/Footer/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <motion.footer 
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="container">
        <motion.div 
          className="footer-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="footer-section" variants={itemVariants}>
            <div className="logo">
              <h3>☕ Fresh Bean Cafe</h3>
            </div>
            <p className="footer-description">
              Crafting exceptional coffee experiences since 2015. 
              Your perfect neighborhood coffee destination.
            </p>
            <motion.div 
              className="social-links"
              variants={containerVariants}
            >
              <motion.a 
                href="#" 
                className="social-link"
                whileHover={{ scale: 1.2, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                📘
              </motion.a>
              <motion.a 
                href="#" 
                className="social-link"
                whileHover={{ scale: 1.2, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                📷
              </motion.a>
              <motion.a 
                href="#" 
                className="social-link"
                whileHover={{ scale: 1.2, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                🐦
              </motion.a>
              <motion.a 
                href="#" 
                className="social-link"
                whileHover={{ scale: 1.2, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                💼
              </motion.a>
            </motion.div>
          </motion.div>

          <motion.div className="footer-section" variants={itemVariants}>
            <h4>Quick Links</h4>
            <motion.div className="footer-links">
              <Link to="/" className="footer-link">Home</Link>
              <Link to="/menu" className="footer-link">Menu</Link>
              <Link to="/about" className="footer-link">About</Link>
              <Link to="/booking" className="footer-link">Reservation</Link>
            </motion.div>
          </motion.div>

          <motion.div className="footer-section" variants={itemVariants}>
            <h4>Contact Info</h4>
            <div className="contact-info">
              <motion.div 
                className="contact-item"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <span className="contact-icon">📧</span>
                <span>hello@freshbeancafe.com</span>
              </motion.div>
              <motion.div 
                className="contact-item"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <span className="contact-icon">📞</span>
                <span>(555) 123-4567</span>
              </motion.div>
              <motion.div 
                className="contact-item"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <span className="contact-icon">📍</span>
                <span>123 Coffee Street<br />Downtown District</span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div className="footer-section" variants={itemVariants}>
            <h4>Opening Hours</h4>
            <div className="opening-hours">
              <motion.div 
                className="hours-item"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <span>Monday - Friday</span>
                <span>7:00 AM - 9:00 PM</span>
              </motion.div>
              <motion.div 
                className="hours-item"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <span>Saturday - Sunday</span>
                <span>8:00 AM - 10:00 PM</span>
              </motion.div>
              <motion.div 
                className="hours-item highlight"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <span>Happy Hour</span>
                <span>3:00 PM - 5:00 PM</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} Fresh Bean Cafe. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#" className="bottom-link">Privacy Policy</a>
              <a href="#" className="bottom-link">Terms of Service</a>
              <a href="#" className="bottom-link">Sitemap</a>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;