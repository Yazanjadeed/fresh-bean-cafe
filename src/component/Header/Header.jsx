import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Header.css';

const Header = () => {
  const location = useLocation();

  const navVariants = {
    hidden: { y: -100 },
    visible: {
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const linkVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2
      }
    }
  };

  return (
    <motion.header 
      className="header"
      variants={navVariants}
      initial="hidden"
      animate="visible"
    >
      <nav className="nav">
        <motion.div 
          className="logo"
          whileHover={{ scale: 1.05 }}
        >
          <Link to="/">
            <h2>☕ Fresh Bean Cafe</h2>
          </Link>
        </motion.div>
        
        <ul className="nav-links">
          <motion.li variants={linkVariants} whileHover="hover">
            <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
              Home
            </Link>
          </motion.li>
          <motion.li variants={linkVariants} whileHover="hover">
            <Link to="/menu" className={location.pathname === '/menu' ? 'active' : ''}>
              Menu
            </Link>
          </motion.li>
          <motion.li variants={linkVariants} whileHover="hover">
            <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>
              About
            </Link>
          </motion.li>
          <motion.li variants={linkVariants} whileHover="hover">
            <Link to="/booking" className={location.pathname === '/booking' ? 'active' : ''}>
              Reservation
            </Link>
          </motion.li>
        </ul>
      </nav>
    </motion.header>
  );
};

export default Header;