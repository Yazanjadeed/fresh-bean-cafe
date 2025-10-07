import React from 'react';
import { motion } from 'framer-motion';
import './Home.css';

// Animations variants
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
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5
    }
  }
};

const Home = () => {
  return (
    <section className="home">
      {/* Hero Section */}
      <motion.div 
        className="home-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div 
          className="hero-content"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <h1 className="hero-title">Experience Premium Coffee</h1>
          <p className="hero-description">
            Discover the perfect blend of rich flavors and cozy atmosphere at Fresh Bean Cafe
          </p>
          <motion.button 
            className="cta-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View Our Menu
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Features Section */}
      <motion.div 
        className="features-section"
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
            transition={{ duration: 0.6 }}
          >
            Why Choose Us
          </motion.h2>
          
          <motion.div 
            className="features-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="feature-card" variants={itemVariants}>
              <div className="feature-icon">🌱</div>
              <h3>Fresh Ingredients</h3>
              <p>We use only the finest, locally-sourced ingredients</p>
            </motion.div>
            
            <motion.div className="feature-card" variants={itemVariants}>
              <div className="feature-icon">👨‍🍳</div>
              <h3>Expert Baristas</h3>
              <p>Our skilled baristas craft each cup with precision</p>
            </motion.div>
            
            <motion.div className="feature-card" variants={itemVariants}>
              <div className="feature-icon">☕</div>
              <h3>Premium Coffee</h3>
              <p>Single-origin beans roasted to perfection</p>
            </motion.div>
            
            <motion.div className="feature-card" variants={itemVariants}>
              <div className="feature-icon">🏠</div>
              <h3>Cozy Atmosphere</h3>
              <p>Perfect environment for work or relaxation</p>
            </motion.div>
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
          <div className="story-content">
            <motion.div 
              className="story-text"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2>Our Story</h2>
              <p>
                Founded in 2015, Fresh Bean Cafe started as a small neighborhood coffee shop 
                with a simple mission: to serve exceptional coffee in a warm, welcoming environment. 
                Today, we continue to honor that tradition while constantly exploring new flavors 
                and brewing techniques.
              </p>
              <p>
                Our passion for quality extends beyond coffee - we believe in creating a community 
                space where everyone feels at home. From our carefully selected beans to our 
                homemade pastries, every detail matters.
              </p>
            </motion.div>
            <motion.div 
              className="story-image"
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div className="image-placeholder">📸</div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Popular Items Section */}
      <motion.div 
        className="popular-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <div className="container">
          <motion.h2 
            className="section-title"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            Customer Favorites
          </motion.h2>
          
          <motion.div 
            className="popular-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div 
              className="popular-item" 
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="popular-image">☕</div>
              <h3>Caramel Macchiato</h3>
              <p>Our most popular sweet coffee creation</p>
              <span className="price">$6.50</span>
            </motion.div>
            
            <motion.div 
              className="popular-item" 
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="popular-image">🥐</div>
              <h3>Butter Croissant</h3>
              <p>Freshly baked, flaky perfection</p>
              <span className="price">$3.50</span>
            </motion.div>
            
            <motion.div 
              className="popular-item" 
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
              <div className="popular-image">🍰</div>
              <h3>Tiramisu</h3>
              <p>Classic Italian dessert masterpiece</p>
              <span className="price">$7.00</span>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Brewing Methods Section */}
      <motion.div 
        className="brewing-section"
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
            Our Brewing Methods
          </motion.h2>
          <motion.div 
            className="brewing-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="brewing-card" variants={itemVariants}>
              <h3>Pour Over</h3>
              <p>Precise water control for clean, nuanced flavors</p>
            </motion.div>
            <motion.div className="brewing-card" variants={itemVariants}>
              <h3>Espresso</h3>
              <p>High pressure extraction for rich, concentrated coffee</p>
            </motion.div>
            <motion.div className="brewing-card" variants={itemVariants}>
              <h3>Cold Brew</h3>
              <p>Slow steeping for smooth, low-acidity coffee</p>
            </motion.div>
            <motion.div className="brewing-card" variants={itemVariants}>
              <h3>French Press</h3>
              <p>Full immersion brewing for bold, full-bodied coffee</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div 
        className="cta-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2>Ready to Experience the Difference?</h2>
            <p>Visit us today and taste why we're the neighborhood's favorite coffee spot</p>
            <div className="cta-buttons">
              <motion.button 
                className="cta-button primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book a Table
              </motion.button>
              <motion.button 
                className="cta-button secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Full Menu
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Home;