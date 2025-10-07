// About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  const cardHover = {
    scale: 1.03,
    y: -5,
    transition: {
      duration: 0.3
    }
  };

  return (
    <motion.section 
      className="about"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <motion.div 
        className="about-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container">
          <motion.div 
            className="hero-content"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <h1 className="hero-title">Our Story</h1>
            <p className="hero-subtitle">
              Crafting exceptional coffee experiences since 2015
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Story Section */}
      <motion.div 
        className="story-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container">
          <div className="story-grid">
            <motion.div 
              className="story-text"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2>From Bean to Cup</h2>
              <p>
                Fresh Bean Cafe was born from a simple passion: to serve the perfect cup of coffee. 
                Our journey began in a small garage where we experimented with different roasting 
                techniques and brewing methods.
              </p>
              <p>
                Today, we're proud to be a community hub where coffee lovers gather to enjoy 
                carefully sourced beans, expertly roasted in-house, and served with genuine warmth.
              </p>
              <motion.div 
                className="stats"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <motion.div className="stat" variants={itemVariants}>
                  <h3>8+</h3>
                  <p>Years of Excellence</p>
                </motion.div>
                <motion.div className="stat" variants={itemVariants}>
                  <h3>50K+</h3>
                  <p>Happy Customers</p>
                </motion.div>
                <motion.div className="stat" variants={itemVariants}>
                  <h3>12</h3>
                  <p>Coffee Origins</p>
                </motion.div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="story-image"
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="image-placeholder">🏪</div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Values Section */}
      <motion.div 
        className="values-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            Our Values
          </motion.h2>
          
          <motion.div 
            className="values-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div 
              className="value-card"
              variants={itemVariants}
              whileHover={cardHover}
            >
              <div className="value-icon">🌱</div>
              <h3>Sustainability</h3>
              <p>We source ethically and support local farmers while minimizing our environmental impact.</p>
            </motion.div>
            
            <motion.div 
              className="value-card"
              variants={itemVariants}
              whileHover={cardHover}
            >
              <div className="value-icon">👥</div>
              <h3>Community</h3>
              <p>We believe in building relationships and creating a welcoming space for everyone.</p>
            </motion.div>
            
            <motion.div 
              className="value-card"
              variants={itemVariants}
              whileHover={cardHover}
            >
              <div className="value-icon">⭐</div>
              <h3>Quality</h3>
              <p>Every cup is crafted with precision using the finest ingredients and techniques.</p>
            </motion.div>
            
            <motion.div 
              className="value-card"
              variants={itemVariants}
              whileHover={cardHover}
            >
              <div className="value-icon">💡</div>
              <h3>Innovation</h3>
              <p>We continuously explore new flavors and brewing methods to delight our customers.</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Team Section */}
      <motion.div 
        className="team-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            Meet Our Team
          </motion.h2>
          
          <motion.div 
            className="team-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div 
              className="team-card"
              variants={itemVariants}
              whileHover={cardHover}
            >
              <div className="team-image">👨‍💼</div>
              <h3>Michael Chen</h3>
              <p className="role">Founder & Head Roaster</p>
              <p className="bio">15+ years in specialty coffee industry</p>
            </motion.div>
            
            <motion.div 
              className="team-card"
              variants={itemVariants}
              whileHover={cardHover}
            >
              <div className="team-image">👩‍🍳</div>
              <h3>Sarah Johnson</h3>
              <p className="role">Head Barista</p>
              <p className="bio">Award-winning latte art specialist</p>
            </motion.div>
            
            <motion.div 
              className="team-card"
              variants={itemVariants}
              whileHover={cardHover}
            >
              <div className="team-image">👨‍🍳</div>
              <h3>David Martinez</h3>
              <p className="role">Pastry Chef</p>
              <p className="bio">French-trained baker with 10 years experience</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Contact Section */}
      <motion.div 
        className="contact-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container">
          <div className="contact-grid">
            <motion.div 
              className="contact-info"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2>Get In Touch</h2>
              <p>We'd love to hear from you. Reach out with any questions or feedback.</p>
              
              <div className="contact-details">
                <motion.div 
                  className="contact-item"
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="contact-icon">📧</div>
                  <div>
                    <h4>Email</h4>
                    <p>hello@freshbeancafe.com</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="contact-item"
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="contact-icon">📞</div>
                  <div>
                    <h4>Phone</h4>
                    <p>(555) 123-4567</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="contact-item"
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="contact-icon">📍</div>
                  <div>
                    <h4>Address</h4>
                    <p>123 Coffee Street<br />Downtown District</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="contact-item"
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="contact-icon">🕒</div>
                  <div>
                    <h4>Hours</h4>
                    <p>Mon-Fri: 7AM-9PM<br />Sat-Sun: 8AM-10PM</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
            
            <motion.div 
              className="contact-form"
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <h3>Send us a Message</h3>
              <form>
                <div className="form-group">
                  <input type="text" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <input type="email" placeholder="Your Email" required />
                </div>
                <div className="form-group">
                  <input type="text" placeholder="Subject" required />
                </div>
                <div className="form-group">
                  <textarea placeholder="Your Message" rows="5" required></textarea>
                </div>
                <motion.button 
                  type="submit"
                  className="submit-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default About;