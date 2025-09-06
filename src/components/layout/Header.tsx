import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Heart, User, Menu, X } from 'lucide-react';
import { useClickOutside } from '../../hooks';

interface HeaderProps {
  isLoggedIn: boolean;
  cartItemCount: number;
  onCartClick: () => void;
  onLoginClick: () => void;
  onLogoClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  isLoggedIn, 
  cartItemCount, 
  onCartClick, 
  onLoginClick, 
  onLogoClick 
}) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  
  useClickOutside(searchRef, () => setIsSearchFocused(false));

  // Variants for animations
  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.2,
        when: 'beforeChildren',
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 }
  };
  
  const mobileMenuVariants = {
    closed: { opacity: 0, x: '100%' },
    open: { opacity: 1, x: 0, transition: { type: 'spring', damping: 20, stiffness: 300 } }
  };

  return (
    <motion.header 
      className="sticky top-0 z-40 bg-white/80 backdrop-blur-md shadow-sm"
      initial="hidden"
      animate="visible"
      variants={navVariants}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div 
            className="flex-shrink-0"
            variants={itemVariants}
          >
            <button 
              className="flex items-center"
              onClick={onLogoClick}
            >
              <span className="text-2xl font-bold text-primary-dark">
                Eco<span className="text-accent">Finds</span>
              </span>
            </button>
          </motion.div>

          {/* Search Bar */}
          <motion.div 
            ref={searchRef}
            className={`hidden md:flex items-center relative flex-1 max-w-md mx-8 ${isSearchFocused ? 'flex-grow' : ''}`}
            variants={itemVariants}
          >
            <div className="relative w-full">
              <motion.div 
                className={`absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400 ${isSearchFocused ? 'text-primary-light' : ''}`}
                animate={{ scale: isSearchFocused ? 1.1 : 1 }}
                transition={{ duration: 0.2 }}
              >
                <Search size={18} />
              </motion.div>
              <input
                type="text"
                className={`block w-full pl-10 pr-4 py-2 border ${isSearchFocused ? 'border-primary-light rounded-t-md' : 'border-gray-300 rounded-md'} 
                          focus:outline-none focus:ring-0 transition-all duration-300`}
                placeholder="Search sustainable finds..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
              />
              
              {/* Search Dropdown */}
              <AnimatePresence>
                {isSearchFocused && (
                  <motion.div 
                    className="absolute left-0 right-0 bg-white border border-primary-light border-t-0 rounded-b-md shadow-lg z-10"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="p-3">
                      <div className="text-sm text-gray-500 mb-2">Popular searches:</div>
                      <div className="space-y-2">
                        <div className="cursor-pointer hover:bg-secondary-light p-2 rounded-md">Eco-friendly clothing</div>
                        <div className="cursor-pointer hover:bg-secondary-light p-2 rounded-md">Sustainable home decor</div>
                        <div className="cursor-pointer hover:bg-secondary-light p-2 rounded-md">Recycled furniture</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Navigation Icons */}
          <motion.div 
            className="hidden md:flex items-center space-x-4"
            variants={itemVariants}
          >
            <motion.div 
              className="p-2 rounded-full hover:bg-secondary-light cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Heart size={22} className="text-neutral-dark" />
            </motion.div>
            <motion.div 
              className="p-2 rounded-full hover:bg-secondary-light cursor-pointer relative"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onCartClick}
            >
              <ShoppingBag size={22} className="text-neutral-dark" />
              {cartItemCount > 0 && (
                <motion.div 
                  className="absolute -top-1 -right-1 bg-accent text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                >
                  {cartItemCount}
                </motion.div>
              )}
            </motion.div>
            <motion.div 
              className="p-2 rounded-full hover:bg-secondary-light cursor-pointer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onLoginClick}
            >
              {isLoggedIn ? (
                <div className="w-6 h-6 rounded-full bg-primary-light flex items-center justify-center text-white text-xs">
                  U
                </div>
              ) : (
                <User size={22} className="text-neutral-dark" />
              )}
            </motion.div>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.div 
            className="md:hidden"
            variants={itemVariants}
          >
            <motion.button
              className="p-2 rounded-md focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileTap={{ scale: 0.95 }}
            >
              <Menu size={24} className="text-neutral-dark" />
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            className="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="absolute right-0 top-0 h-full w-4/5 max-w-xs bg-white shadow-xl"
              initial="closed"
              animate="open"
              exit="closed"
              variants={mobileMenuVariants}
            >
              <div className="p-5">
                <div className="flex justify-between items-center mb-8">
                  <span className="text-xl font-bold text-primary-dark">
                    Eco<span className="text-accent">Finds</span>
                  </span>
                  <button 
                    className="p-2 rounded-md focus:outline-none"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <X size={24} className="text-neutral-dark" />
                  </button>
                </div>

                {/* Mobile Search */}
                <div className="mb-6">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                      <Search size={18} />
                    </div>
                    <input
                      type="text"
                      className="block w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-0 focus:border-primary-light"
                      placeholder="Search..."
                    />
                  </div>
                </div>

                {/* Mobile Navigation Links */}
                <nav className="space-y-6">
                  <button 
                    onClick={() => {
                      onLoginClick();
                      setIsMenuOpen(false);
                    }} 
                    className="flex items-center space-x-3 text-neutral-dark hover:text-primary-dark w-full"
                  >
                    <User size={20} />
                    <span>{isLoggedIn ? 'Profile' : 'Login / Register'}</span>
                  </button>
                  <button className="flex items-center space-x-3 text-neutral-dark hover:text-primary-dark w-full">
                    <Heart size={20} />
                    <span>Favorites</span>
                  </button>
                  <button 
                    onClick={() => {
                      onCartClick();
                      setIsMenuOpen(false);
                    }} 
                    className="flex items-center space-x-3 text-neutral-dark hover:text-primary-dark w-full"
                  >
                    <div className="relative">
                      <ShoppingBag size={20} />
                      {cartItemCount > 0 && (
                        <div className="absolute -top-1 -right-1 bg-accent text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">
                          {cartItemCount}
                        </div>
                      )}
                    </div>
                    <span>Cart</span>
                  </button>

                  <div className="pt-6 border-t border-gray-200">
                    <button className="block w-full py-3 px-4 bg-primary-light text-white rounded-md text-center">
                      Sell an Item
                    </button>
                  </div>
                </nav>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
