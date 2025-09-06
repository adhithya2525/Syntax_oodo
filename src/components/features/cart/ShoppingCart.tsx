import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, AlertCircle, ChevronRight, ArrowRight } from 'lucide-react';
import CartItem from './CartItem';
import Button from '../../ui/Button';
import { CartItem as CartItemType } from '../../../types';
import { formatPrice } from '../../../utils/helpers';

interface ShoppingCartProps {
  items: CartItemType[];
  onRemoveItem: (id: string) => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

const ShoppingCart: React.FC<ShoppingCartProps> = ({
  items,
  onRemoveItem,
  onUpdateQuantity,
  onCheckout,
  onContinueShopping
}) => {
  const [subtotal, setSubtotal] = useState(0);
  const [shipping, setShipping] = useState(0);
  const [total, setTotal] = useState(0);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  
  // Calculate totals whenever items change
  useEffect(() => {
    const newSubtotal = items.reduce((sum, item) => {
      return sum + (item.product.price * item.quantity);
    }, 0);
    
    setSubtotal(newSubtotal);
    
    // Calculate shipping (free over $50, otherwise $4.99)
    const newShipping = newSubtotal > 50 ? 0 : 4.99;
    setShipping(newShipping);
    
    // Calculate total
    setTotal(newSubtotal - discount + newShipping);
  }, [items, discount]);
  
  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset messages
    setPromoError('');
    setPromoSuccess('');
    
    if (!promoCode) {
      setPromoError('Please enter a promo code');
      return;
    }
    
    // Example promo code validation
    if (promoCode.toUpperCase() === 'ECO20') {
      const newDiscount = subtotal * 0.2; // 20% off
      setDiscount(newDiscount);
      setPromoSuccess('20% discount applied!');
    } else {
      setPromoError('Invalid promo code');
    }
  };
  
  // Empty cart animation variants
  const emptyCartVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6 text-neutral-dark">Your Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items Section */}
        <div className="lg:col-span-2">
          <motion.div 
            className="bg-white rounded-xl shadow-sm p-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {items.length > 0 ? (
              <>
                <div className="border-b border-gray-200 pb-4 mb-4">
                  <h2 className="text-lg font-medium text-neutral-dark">
                    Cart Items ({items.length})
                  </h2>
                </div>
                
                <AnimatePresence>
                  {items.map((item) => (
                    <CartItem
                      key={item.product.id}
                      item={item}
                      onRemove={onRemoveItem}
                      onUpdateQuantity={onUpdateQuantity}
                    />
                  ))}
                </AnimatePresence>
              </>
            ) : (
              <motion.div 
                className="py-12 text-center"
                variants={emptyCartVariants}
                initial="hidden"
                animate="visible"
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-secondary-light rounded-full flex items-center justify-center">
                  <ShoppingBag size={32} className="text-primary-light" />
                </div>
                <h3 className="text-xl font-medium text-neutral-dark mb-2">Your cart is empty</h3>
                <p className="text-gray-500 mb-6">Looks like you haven't added anything to your cart yet.</p>
                <Button variant="primary" onClick={onContinueShopping}>
                  Continue Shopping
                </Button>
              </motion.div>
            )}
          </motion.div>
        </div>
        
        {/* Order Summary Section */}
        {items.length > 0 && (
          <div className="lg:col-span-1">
            <motion.div 
              className="bg-white rounded-xl shadow-sm p-6 sticky top-24"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <h2 className="text-lg font-medium text-neutral-dark mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                
                {discount > 0 && (
                  <div className="flex justify-between text-accent">
                    <span>Discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
                
                <div className="pt-3 mt-3 border-t border-gray-100">
                  <div className="flex justify-between font-semibold text-neutral-dark">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  {subtotal < 50 && (
                    <div className="text-xs text-primary-light mt-1">
                      Add {formatPrice(50 - subtotal)} more for free shipping
                    </div>
                  )}
                </div>
              </div>
              
              {/* Promo Code */}
              <form onSubmit={handlePromoSubmit} className="mb-6">
                <div className="relative">
                  <input
                    type="text"
                    className="w-full px-3 py-2 pr-24 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-light"
                    placeholder="Promo code"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                  />
                  <button 
                    type="submit"
                    className="absolute right-1 top-1 px-3 py-1 bg-primary-light text-white text-sm rounded"
                  >
                    Apply
                  </button>
                </div>
                
                {promoError && (
                  <div className="flex items-center mt-2 text-xs text-red-500">
                    <AlertCircle size={12} className="mr-1" />
                    {promoError}
                  </div>
                )}
                
                {promoSuccess && (
                  <div className="flex items-center mt-2 text-xs text-green-500">
                    <AlertCircle size={12} className="mr-1" />
                    {promoSuccess}
                  </div>
                )}
              </form>
              
              {/* Checkout Button */}
              <Button 
                variant="accent" 
                fullWidth
                onClick={onCheckout}
                className="mb-4"
              >
                Checkout <ArrowRight size={16} className="ml-1" />
              </Button>
              
              {/* Shipping & Returns */}
              <div className="text-sm text-gray-500 mt-4">
                <div className="flex items-center mb-2 text-primary-dark">
                  <span className="font-medium">Shipping & Returns</span>
                  <ChevronRight size={16} className="ml-1" />
                </div>
                <p>Free shipping on orders over $50. Free returns within 30 days.</p>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShoppingCart;
