import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus } from 'lucide-react';
import { CartItem as CartItemType } from '../../../types';
import { formatPrice } from '../../../utils/helpers';

interface CartItemProps {
  item: CartItemType;
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
}

const CartItem: React.FC<CartItemProps> = ({ item, onRemove, onUpdateQuantity }) => {
  const [isRemoving, setIsRemoving] = useState(false);
  
  const handleRemove = () => {
    setIsRemoving(true);
    
    // Delay the actual removal to allow for exit animation
    setTimeout(() => {
      onRemove(item.product.id);
    }, 300);
  };
  
  const increaseQuantity = () => {
    onUpdateQuantity(item.product.id, item.quantity + 1);
  };
  
  const decreaseQuantity = () => {
    if (item.quantity > 1) {
      onUpdateQuantity(item.product.id, item.quantity - 1);
    }
  };
  
  const itemTotal = item.product.price * item.quantity;
  
  return (
    <motion.div 
      className="flex flex-col sm:flex-row items-start sm:items-center py-4 border-b border-gray-200"
      layout
      initial={{ opacity: 1, x: 0 }}
      animate={{ 
        opacity: isRemoving ? 0 : 1, 
        x: isRemoving ? -100 : 0,
        height: isRemoving ? 0 : 'auto'
      }}
      transition={{ duration: 0.3 }}
      whileHover={{ backgroundColor: '#f9f9f9' }}
    >
      <div className="flex-shrink-0 w-20 h-20 rounded-md overflow-hidden mr-4">
        <motion.img 
          src={item.product.images[0]} 
          alt={item.product.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
        />
      </div>
      
      <div className="flex-1 min-w-0">
        <h3 className="text-base font-medium text-neutral-dark truncate">{item.product.title}</h3>
        <p className="text-sm text-gray-500">
          {item.product.category} • {item.product.condition}
        </p>
        {item.product.isEcoFriendly && (
          <span className="inline-block mt-1 text-xs bg-primary-light text-white px-2 py-1 rounded">
            Eco-Friendly
          </span>
        )}
      </div>
      
      <div className="flex items-center mt-3 sm:mt-0">
        <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
          <motion.button 
            className="px-2 py-1 bg-gray-100 text-gray-600"
            whileTap={{ scale: 0.9 }}
            onClick={decreaseQuantity}
            disabled={item.quantity <= 1}
          >
            <Minus size={16} />
          </motion.button>
          
          <input
            type="text"
            value={item.quantity}
            readOnly
            className="w-10 text-center py-1 border-x border-gray-300 focus:outline-none"
          />
          
          <motion.button 
            className="px-2 py-1 bg-gray-100 text-gray-600"
            whileTap={{ scale: 0.9 }}
            onClick={increaseQuantity}
          >
            <Plus size={16} />
          </motion.button>
        </div>
        
        <div className="ml-4 w-20 text-right">
          <div className="font-medium text-neutral-dark">{formatPrice(itemTotal)}</div>
          <div className="text-xs text-gray-500">
            {item.quantity > 1 && `${formatPrice(item.product.price)} each`}
          </div>
        </div>
        
        <motion.button 
          className="ml-4 text-gray-400 hover:text-red-500"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleRemove}
        >
          <Trash2 size={18} />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default CartItem;
