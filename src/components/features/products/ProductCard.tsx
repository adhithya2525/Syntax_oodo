import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../../../types';
import { formatPrice, truncateText } from '../../../utils/helpers';

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
  onAddToCart?: () => void;
  onToggleFavorite?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onClick,
  onAddToCart,
  onToggleFavorite
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    if (onToggleFavorite) {
      onToggleFavorite();
    }
  };
  
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart();
    }
  };
  
  // Switch image when hovering over thumbnails
  const handleThumbnailHover = (index: number) => {
    setCurrentImageIndex(index);
  };

  return (
    <motion.div 
      className="relative overflow-hidden rounded-xl bg-white shadow-smooth cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={{ 
        y: -8, 
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        transition: { duration: 0.3 }
      }}
    >
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden">
        <motion.img
          src={product.images[currentImageIndex]}
          alt={product.title}
          className="object-cover w-full h-full transition-transform duration-500"
          animate={{ 
            scale: isHovered ? 1.05 : 1,
          }}
        />
        
        {/* Price Badge */}
        <motion.div 
          className="absolute top-3 left-3 bg-white/90 px-2 py-1 rounded-md shadow-sm"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <span className="font-semibold text-neutral-dark">{formatPrice(product.price)}</span>
        </motion.div>
        
        {/* Eco Badge */}
        {product.isEcoFriendly && (
          <motion.div 
            className="absolute top-3 right-3 bg-primary-light text-white px-2 py-1 rounded-md text-xs font-medium"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            Eco-Friendly
          </motion.div>
        )}
        
        {/* Favorite Button */}
        <motion.button 
          className={`absolute bottom-3 right-3 p-2 rounded-full ${isFavorite ? 'bg-accent text-white' : 'bg-white text-neutral-dark'}`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleFavoriteClick}
        >
          <Heart size={18} fill={isFavorite ? "white" : "none"} />
        </motion.button>
      </div>
      
      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-semibold text-neutral-dark mb-1">
          {truncateText(product.title, 40)}
        </h3>
        
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-sm text-gray-500">{product.category}</span>
          <span className="text-sm text-gray-500">•</span>
          <span className="text-sm text-gray-500">{product.condition}</span>
        </div>
        
        <div className="flex items-center mb-3">
          <img 
            src={product.seller.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(product.seller.name)}&background=87A96B&color=fff`} 
            alt={product.seller.name}
            className="w-6 h-6 rounded-full mr-2"
          />
          <span className="text-sm text-gray-600">{product.seller.name}</span>
        </div>
        
        {/* Product thumbnails that appear on hover */}
        <AnimatePresence>
          {isHovered && product.images.length > 1 && (
            <motion.div 
              className="flex space-x-2 mt-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
            >
              {product.images.slice(0, 4).map((image, index) => (
                <motion.div 
                  key={index}
                  className={`w-10 h-10 rounded-md overflow-hidden cursor-pointer border-2 ${index === currentImageIndex ? 'border-primary-light' : 'border-transparent'}`}
                  onHoverStart={() => handleThumbnailHover(index)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img 
                    src={image} 
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Add to Cart Button - Appears on hover */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="absolute inset-x-0 bottom-0 p-3 bg-white/95 border-t border-gray-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
          >
            <motion.button
              className="w-full py-2 bg-accent text-white rounded-md flex items-center justify-center space-x-2"
              whileHover={{ backgroundColor: '#d86b50' }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
            >
              <ShoppingBag size={16} />
              <span>Add to Cart</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ProductCard;
