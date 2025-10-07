// Menu.jsx
import React from 'react';
import { motion } from 'framer-motion';
import './Menu.css';

const Menu = () => {
  const coffeeItems = [
    {
      id: 1,
      name: "Espresso",
      description: "Strong and concentrated coffee with rich flavor",
      price: "$5",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=200&h=200&fit=crop"
    },
    {
      id: 2,
      name: "Cappuccino",
      description: "Espresso with steamed milk and smooth foam",
      price: "$6",
      image: "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=200&h=200&fit=crop"
    },
    {
      id: 3,
      name: "Latte",
      description: "Espresso with large amount of steamed milk",
      price: "$7",
      image: "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=200&h=200&fit=crop"
    },
    {
      id: 4,
      name: "Mocha",
      description: "Espresso with chocolate and steamed milk",
      price: "$8",
      image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=200&h=200&fit=crop"
    },
    {
      id: 5,
      name: "Americano",
      description: "Espresso with hot water for smooth taste",
      price: "$4",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=200&h=200&fit=crop"
    },
    {
      id: 6,
      name: "Cold Brew",
      description: "Slow-steeped coffee served cold",
      price: "$6",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200&h=200&fit=crop"
    }
  ];

  const foodItems = [
    {
      id: 1,
      name: "Croissant",
      description: "Fresh butter croissant",
      price: "$3",
      image: "https://images.unsplash.com/photo-1555507038-44dae8acdb54?w=200&h=200&fit=crop"
    },
    {
      id: 2,
      name: "Cheesecake",
      description: "Classic cheesecake with fresh berries",
      price: "$8",
      image: "https://images.unsplash.com/photo-1567306301408-9b74779a11af?w=200&h=200&fit=crop"
    },
    {
      id: 3,
      name: "Grilled Cheese",
      description: "Toasted cheese sandwich with fresh bread",
      price: "$7",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=200&h=200&fit=crop"
    },
    {
      id: 4,
      name: "Fresh Salad",
      description: "Fresh vegetable salad with special dressing",
      price: "$9",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&h=200&fit=crop"
    }
  ];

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
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const cardHover = {
    scale: 1.03,
    y: -5,
    transition: {
      duration: 0.2,
      ease: "easeInOut"
    }
  };

  return (
    <motion.section 
      className="menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <motion.div 
          className="menu-header"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className="menu-title">Our Menu</h1>
          <p className="menu-subtitle">Enjoy our premium coffee and delicious snacks</p>
        </motion.div>

        <motion.div 
          className="menu-categories"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div 
            className="category"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="category-title">Coffee & Drinks</h2>
            <motion.div 
              className="items-grid"
              variants={containerVariants}
            >
              {coffeeItems.map(item => (
                <motion.div 
                  key={item.id} 
                  className="menu-item"
                  variants={itemVariants}
                  whileHover={cardHover}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div 
                    className="item-image"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <img src={item.image} alt={item.name} />
                  </motion.div>
                  <div className="item-content">
                    <div className="item-header">
                      <h3 className="item-name">{item.name}</h3>
                      <motion.span 
                        className="item-price"
                        whileHover={{ scale: 1.1 }}
                      >
                        {item.price}
                      </motion.span>
                    </div>
                    <p className="item-description">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            className="category"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h2 className="category-title">Food & Snacks</h2>
            <motion.div 
              className="items-grid"
              variants={containerVariants}
            >
              {foodItems.map(item => (
                <motion.div 
                  key={item.id} 
                  className="menu-item"
                  variants={itemVariants}
                  whileHover={cardHover}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div 
                    className="item-image"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <img src={item.image} alt={item.name} />
                  </motion.div>
                  <div className="item-content">
                    <div className="item-header">
                      <h3 className="item-name">{item.name}</h3>
                      <motion.span 
                        className="item-price"
                        whileHover={{ scale: 1.1 }}
                      >
                        {item.price}
                      </motion.span>
                    </div>
                    <p className="item-description">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Menu;