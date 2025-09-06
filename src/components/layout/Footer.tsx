import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 300, damping: 20 }
    }
  };

  const linkVariants = {
    hover: { scale: 1.05, x: 5 }
  };

  return (
    <motion.footer 
      className="bg-primary-dark text-white pt-12 pb-6"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About Column */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-semibold mb-4">EcoFinds</h3>
            <p className="text-secondary-light mb-4 text-sm">
              A sustainable marketplace connecting eco-conscious buyers and sellers. 
              Join us in reducing waste and promoting sustainable consumption.
            </p>
            <div className="flex space-x-4">
              <motion.a 
                href="#" 
                className="text-white hover:text-accent transition-colors duration-300"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Facebook size={20} />
              </motion.a>
              <motion.a 
                href="#" 
                className="text-white hover:text-accent transition-colors duration-300"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Twitter size={20} />
              </motion.a>
              <motion.a 
                href="#" 
                className="text-white hover:text-accent transition-colors duration-300"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              >
                <Instagram size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Categories Column */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              {['Fashion', 'Home Decor', 'Furniture', 'Electronics', 'Accessories'].map((item) => (
                <motion.li key={item} variants={linkVariants} whileHover="hover">
                  <a href="#" className="text-secondary-light hover:text-accent transition-colors duration-300 flex items-center">
                    <span className="mr-1">›</span> {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Quick Links Column */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['About Us', 'How It Works', 'Sustainability', 'FAQs', 'Terms of Service', 'Privacy Policy'].map((item) => (
                <motion.li key={item} variants={linkVariants} whileHover="hover">
                  <a href="#" className="text-secondary-light hover:text-accent transition-colors duration-300 flex items-center">
                    <span className="mr-1">›</span> {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Column */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={18} className="mr-2 mt-1 text-accent" />
                <span className="text-secondary-light">123 Sustainable Ave, Green City, Earth</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-2 text-accent" />
                <span className="text-secondary-light">(123) 456-7890</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-2 text-accent" />
                <span className="text-secondary-light">hello@ecofinds.com</span>
              </li>
            </ul>
            
            {/* Newsletter */}
            <div className="mt-4">
              <h4 className="text-sm font-semibold mb-2">Subscribe to our newsletter</h4>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="px-3 py-2 rounded-l-md text-neutral-dark focus:outline-none flex-grow text-sm"
                />
                <motion.button 
                  className="bg-accent text-white px-3 py-2 rounded-r-md"
                  whileHover={{ backgroundColor: '#d86b50' }}
                  whileTap={{ scale: 0.95 }}
                >
                  Subscribe
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Bottom Section */}
        <motion.div 
          className="pt-6 mt-6 border-t border-primary-light text-center text-sm text-secondary-light"
          variants={itemVariants}
        >
          <p>© {new Date().getFullYear()} EcoFinds. All rights reserved.</p>
          <p className="mt-2">Made with 💚 for a sustainable future</p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
