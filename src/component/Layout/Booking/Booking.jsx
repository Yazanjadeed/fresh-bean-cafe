// Booking.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Booking.css';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '1',
    specialRequests: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    console.log('Booking submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '1',
        specialRequests: ''
      });
    }, 3000);
  };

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
    scale: 1.02,
    y: -5,
    transition: {
      duration: 0.3
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <motion.section 
      className="booking"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <motion.div 
        className="booking-hero"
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
            <h1 className="hero-title">Book Your Table</h1>
            <p className="hero-subtitle">
              Reserve your spot for an unforgettable coffee experience
            </p>
          </motion.div>
        </div>
      </motion.div>

      <div className="container">
        <div className="booking-content">
          {/* Booking Form */}
          <motion.div 
            className="booking-form-section"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="form-container"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.h2 
                className="section-title"
                variants={itemVariants}
              >
                Make a Reservation
              </motion.h2>

              {isSubmitted ? (
                <motion.div 
                  className="success-message"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="success-icon">✅</div>
                  <h3>Booking Confirmed!</h3>
                  <p>Thank you for your reservation. We'll see you soon!</p>
                  <p className="confirmation-details">
                    A confirmation email has been sent to {formData.email}
                  </p>
                </motion.div>
              ) : (
                <motion.form 
                  className="booking-form"
                  onSubmit={handleSubmit}
                  variants={containerVariants}
                >
                  <div className="form-row">
                    <motion.div className="form-group" variants={itemVariants}>
                      <label htmlFor="name">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your full name"
                      />
                    </motion.div>

                    <motion.div className="form-group" variants={itemVariants}>
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your@email.com"
                      />
                    </motion.div>
                  </div>

                  <div className="form-row">
                    <motion.div className="form-group" variants={itemVariants}>
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="(555) 123-4567"
                      />
                    </motion.div>

                    <motion.div className="form-group" variants={itemVariants}>
                      <label htmlFor="guests">Number of Guests *</label>
                      <select
                        id="guests"
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        required
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'person' : 'people'}
                          </option>
                        ))}
                        <option value="9+">9+ people (call us)</option>
                      </select>
                    </motion.div>
                  </div>

                  <div className="form-row">
                    <motion.div className="form-group" variants={itemVariants}>
                      <label htmlFor="date">Date *</label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        min={today}
                      />
                    </motion.div>

                    <motion.div className="form-group" variants={itemVariants}>
                      <label htmlFor="time">Time *</label>
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select time</option>
                        <option value="07:00">7:00 AM</option>
                        <option value="08:00">8:00 AM</option>
                        <option value="09:00">9:00 AM</option>
                        <option value="10:00">10:00 AM</option>
                        <option value="11:00">11:00 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="13:00">1:00 PM</option>
                        <option value="14:00">2:00 PM</option>
                        <option value="15:00">3:00 PM</option>
                        <option value="16:00">4:00 PM</option>
                        <option value="17:00">5:00 PM</option>
                        <option value="18:00">6:00 PM</option>
                        <option value="19:00">7:00 PM</option>
                        <option value="20:00">8:00 PM</option>
                      </select>
                    </motion.div>
                  </div>

                  <motion.div className="form-group" variants={itemVariants}>
                    <label htmlFor="specialRequests">Special Requests</label>
                    <textarea
                      id="specialRequests"
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleChange}
                      placeholder="Any special requirements or celebrations?"
                      rows="4"
                    />
                  </motion.div>

                  <motion.button
                    type="submit"
                    className="submit-btn"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Book Table Now
                  </motion.button>
                </motion.form>
              )}
            </motion.div>
          </motion.div>

          {/* Info Cards */}
          <motion.div 
            className="info-cards-section"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div 
              className="info-cards"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div 
                className="info-card"
                variants={itemVariants}
                whileHover={cardHover}
              >
                <div className="card-icon">⏰</div>
                <h3>Opening Hours</h3>
                <div className="hours-list">
                  <div className="hour-item">
                    <span>Monday - Friday</span>
                    <span>7:00 AM - 9:00 PM</span>
                  </div>
                  <div className="hour-item">
                    <span>Saturday - Sunday</span>
                    <span>8:00 AM - 10:00 PM</span>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="info-card"
                variants={itemVariants}
                whileHover={cardHover}
              >
                <div className="card-icon">📞</div>
                <h3>Contact Info</h3>
                <div className="contact-list">
                  <p>📧 hello@freshbeancafe.com</p>
                  <p>📱 (555) 123-4567</p>
                  <p>📍 123 Coffee Street</p>
                </div>
              </motion.div>

              <motion.div 
                className="info-card"
                variants={itemVariants}
                whileHover={cardHover}
              >
                <div className="card-icon">💡</div>
                <h3>Good to Know</h3>
                <ul className="tips-list">
                  <li>Reservations held for 15 minutes</li>
                  <li>Free cancellation up to 2 hours before</li>
                  <li>Special events? Contact us directly</li>
                </ul>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Booking;