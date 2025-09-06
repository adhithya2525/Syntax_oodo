import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Share2, Star, Check, MapPin, ArrowLeft, ArrowRight } from 'lucide-react';
import Button from '../../ui/Button';
import { Product, Review, CartItem } from '../../../types';
import { formatPrice, formatRelativeTime } from '../../../utils/helpers';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (item: CartItem) => void;
  onToggleFavorite: (product: Product) => void;
}

const ProductDetailView: React.FC<ProductDetailProps> = ({
  product,
  onAddToCart,
  onToggleFavorite
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'details' | 'reviews'>('description');
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  
  const handleFavoriteClick = () => {
    setIsFavorite(!isFavorite);
    onToggleFavorite(product);
  };
  
  const handleAddToCart = () => {
    onAddToCart({
      product,
      quantity
    });
  };
  
  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value > 0) {
      setQuantity(value);
    }
  };
  
  const incrementQuantity = () => {
    setQuantity(prev => prev + 1);
  };
  
  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };
  
  const handleImageClick = (index: number) => {
    setCurrentImageIndex(index);
  };
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    
    setZoomPosition({ x, y });
  };
  
  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };
  
  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };
  
  // Calculate average rating
  const averageRating = product.reviews 
    ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
    : 0;
    
  const roundedRating = Math.round(averageRating * 10) / 10;
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Images */}
        <motion.div 
          className="space-y-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Main Image with Zoom */}
          <div 
            className="relative aspect-square rounded-xl overflow-hidden bg-white"
            onMouseEnter={() => setIsZoomed(true)}
            onMouseLeave={() => setIsZoomed(false)}
            onMouseMove={handleMouseMove}
          >
            <motion.img
              src={product.images[currentImageIndex]}
              alt={product.title}
              className={`w-full h-full object-contain transition-transform duration-300 ${
                isZoomed ? 'scale-150' : 'scale-100'
              }`}
              style={
                isZoomed 
                  ? { 
                      transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                    }
                  : undefined
              }
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            
            {/* Navigation Arrows */}
            <button 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white/80 text-neutral-dark hover:bg-white"
              onClick={prevImage}
            >
              <ArrowLeft size={20} />
            </button>
            
            <button 
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white/80 text-neutral-dark hover:bg-white"
              onClick={nextImage}
            >
              <ArrowRight size={20} />
            </button>
          </div>
          
          {/* Thumbnail Gallery */}
          <div className="flex space-x-2 overflow-x-auto py-2">
            {product.images.map((image, index) => (
              <motion.div
                key={index}
                className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden cursor-pointer ${
                  currentImageIndex === index ? 'ring-2 ring-primary-light' : 'ring-1 ring-gray-200'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleImageClick(index)}
              >
                <img 
                  src={image} 
                  alt={`${product.title} - view ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* Product Info */}
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {/* Title and Price */}
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-neutral-dark">{product.title}</h1>
            <div className="flex items-center justify-between mt-2">
              <span className="text-2xl font-bold text-neutral-dark">{formatPrice(product.price)}</span>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star 
                    key={star}
                    size={16} 
                    className={star <= Math.round(averageRating) ? 'text-yellow-400 fill-current' : 'text-gray-300'} 
                  />
                ))}
                <span className="text-sm text-gray-600 ml-1">
                  {roundedRating.toFixed(1)} ({product.reviews?.length || 0})
                </span>
              </div>
            </div>
          </div>
          
          {/* Category and Condition */}
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-neutral-dark">
              {product.category}
            </span>
            <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-neutral-dark">
              {product.condition}
            </span>
            {product.isEcoFriendly && (
              <span className="px-3 py-1 bg-primary-light text-white rounded-full text-sm">
                Eco-Friendly
              </span>
            )}
          </div>
          
          {/* Location and Listed Date */}
          <div className="flex items-center text-sm text-gray-500">
            {product.location && (
              <div className="flex items-center mr-4">
                <MapPin size={14} className="mr-1" />
                <span>{product.location}</span>
              </div>
            )}
            <div>
              Listed {formatRelativeTime(product.listedDate)}
            </div>
          </div>
          
          {/* Eco Attributes */}
          {product.isEcoFriendly && product.ecoAttributes && product.ecoAttributes.length > 0 && (
            <div className="bg-secondary-light rounded-lg p-4">
              <h3 className="font-medium text-primary-dark mb-2">Sustainability Features</h3>
              <ul className="space-y-1">
                {product.ecoAttributes.map((attribute, index) => (
                  <li key={index} className="flex items-start">
                    <Check size={16} className="text-primary-light mr-2 mt-1 flex-shrink-0" />
                    <span className="text-sm">{attribute}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          {/* Quantity and Add to Cart */}
          <div className="space-y-4">
            <div className="flex items-center">
              <span className="mr-4 text-neutral-dark">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                <button 
                  className="px-3 py-2 bg-gray-100 text-neutral-dark"
                  onClick={decrementQuantity}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={handleQuantityChange}
                  className="w-12 text-center border-x border-gray-300 py-2 focus:outline-none"
                />
                <button 
                  className="px-3 py-2 bg-gray-100 text-neutral-dark"
                  onClick={incrementQuantity}
                >
                  +
                </button>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <Button 
                variant="accent"
                onClick={handleAddToCart}
                className="flex-1"
                icon={<ShoppingBag size={18} />}
              >
                Add to Cart
              </Button>
              
              <Button 
                variant="outline"
                onClick={handleFavoriteClick}
                className={isFavorite ? 'bg-accent text-white border-accent' : ''}
                icon={<Heart size={18} fill={isFavorite ? "currentColor" : "none"} />}
              >
                {isFavorite ? 'Saved' : 'Save'}
              </Button>
              
              <Button variant="ghost" icon={<Share2 size={18} />}>
                Share
              </Button>
            </div>
          </div>
          
          {/* Seller Info */}
          <div className="border-t border-gray-200 pt-4">
            <h3 className="font-medium text-neutral-dark mb-2">About the seller</h3>
            <div className="flex items-center">
              <img
                src={product.seller.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(product.seller.name)}&background=87A96B&color=fff`}
                alt={product.seller.name}
                className="w-12 h-12 rounded-full mr-3"
              />
              <div>
                <div className="font-medium text-neutral-dark">{product.seller.name}</div>
                <div className="text-sm text-gray-500">Member since {new Date(product.seller.joinedDate).getFullYear()}</div>
              </div>
              <Button variant="outline" className="ml-auto text-sm" size="sm">
                View Profile
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Tabs Section */}
      <motion.div 
        className="mt-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="border-b border-gray-200">
          <div className="flex space-x-8">
            {['description', 'details', 'reviews'].map((tab) => (
              <button
                key={tab}
                className={`pb-4 font-medium text-sm uppercase tracking-wide border-b-2 ${
                  activeTab === tab 
                    ? 'border-primary-light text-primary-light' 
                    : 'border-transparent text-gray-500 hover:text-neutral-dark'
                }`}
                onClick={() => setActiveTab(tab as any)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        
        <div className="py-6">
          <AnimatePresence mode="wait">
            {activeTab === 'description' && (
              <motion.div
                key="description"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-gray-700 leading-relaxed">
                  {product.description}
                </p>
              </motion.div>
            )}
            
            {activeTab === 'details' && (
              <motion.div
                key="details"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-medium text-neutral-dark mb-3">Product Details</h3>
                    <ul className="space-y-2">
                      <li className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Condition</span>
                        <span className="font-medium text-neutral-dark">{product.condition}</span>
                      </li>
                      <li className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Category</span>
                        <span className="font-medium text-neutral-dark">{product.category}</span>
                      </li>
                      <li className="flex justify-between border-b border-gray-100 pb-2">
                        <span className="text-gray-500">Listed on</span>
                        <span className="font-medium text-neutral-dark">
                          {new Date(product.listedDate).toLocaleDateString()}
                        </span>
                      </li>
                      {product.location && (
                        <li className="flex justify-between border-b border-gray-100 pb-2">
                          <span className="text-gray-500">Location</span>
                          <span className="font-medium text-neutral-dark">{product.location}</span>
                        </li>
                      )}
                    </ul>
                  </div>
                  
                  {product.isEcoFriendly && (
                    <div>
                      <h3 className="font-medium text-neutral-dark mb-3">Eco-Friendly Features</h3>
                      <ul className="space-y-2">
                        {product.ecoAttributes?.map((attribute, index) => (
                          <li key={index} className="flex items-start border-b border-gray-100 pb-2">
                            <Check size={16} className="text-primary-light mr-2 mt-1 flex-shrink-0" />
                            <span className="text-gray-700">{attribute}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
            
            {activeTab === 'reviews' && (
              <motion.div
                key="reviews"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {product.reviews && product.reviews.length > 0 ? (
                  <div className="space-y-6">
                    <div className="flex items-center">
                      <div className="flex items-center mr-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star}
                            size={20} 
                            className={star <= Math.round(averageRating) ? 'text-yellow-400 fill-current' : 'text-gray-300'} 
                          />
                        ))}
                      </div>
                      <span className="text-xl font-medium text-neutral-dark">
                        {roundedRating.toFixed(1)} out of 5
                      </span>
                    </div>
                    
                    {product.reviews.map((review: Review) => (
                      <div key={review.id} className="border-b border-gray-100 pb-4">
                        <div className="flex items-center mb-2">
                          <img
                            src={review.author.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(review.author.name)}&background=87A96B&color=fff`}
                            alt={review.author.name}
                            className="w-10 h-10 rounded-full mr-3"
                          />
                          <div>
                            <div className="font-medium text-neutral-dark">{review.author.name}</div>
                            <div className="text-xs text-gray-500">
                              {new Date(review.date).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="ml-auto flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star 
                                key={star}
                                size={14} 
                                className={star <= review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'} 
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-700">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="text-xl font-medium text-neutral-dark mb-2">No reviews yet</div>
                    <p className="text-gray-500 mb-6">Be the first to review this product</p>
                    <Button variant="primary">Write a Review</Button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default ProductDetailView;
