import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { Product } from '../../../types';
import { FilterOptions } from '../../../types';
import { Filter, Sliders, ChevronDown } from 'lucide-react';

interface ProductListProps {
  products: Product[];
  onProductClick: (product: Product) => void;
  onToggleFavorite: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  filters?: FilterOptions;
  onFilterChange?: (filters: FilterOptions) => void;
}

const ProductList: React.FC<ProductListProps> = ({
  products,
  onProductClick,
  onToggleFavorite,
  onAddToCart,
  filters,
  onFilterChange
}) => {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(filters?.category);
  
  // Update filtered products when props change
  useEffect(() => {
    setFilteredProducts(products);
  }, [products]);
  
  // Simulate applying filters when they change
  useEffect(() => {
    if (filters) {
      setIsLoading(true);
      
      // Simulate API call delay
      const timer = setTimeout(() => {
        // In a real app, you'd fetch filtered products from an API
        setFilteredProducts(products);
        setIsLoading(false);
      }, 800);
      
      return () => clearTimeout(timer);
    }
  }, [filters, products]);
  
  const toggleFilter = () => {
    setIsFilterVisible(!isFilterVisible);
  };
  
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (onFilterChange && filters) {
      onFilterChange({ ...filters, category });
    }
  };
  
  const categories = [
    'All',
    'Fashion',
    'Furniture',
    'Electronics',
    'Home Decor',
    'Garden',
    'Sports',
    'Toys'
  ];
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Category Filters */}
      <motion.div 
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold text-neutral-dark">Sustainable Finds</h2>
          
          <button 
            className="flex items-center space-x-2 bg-white py-2 px-4 rounded-md shadow-sm hover:shadow text-neutral-dark"
            onClick={toggleFilter}
          >
            <Sliders size={18} />
            <span>Filters</span>
          </button>
        </div>
        
        <div className="flex overflow-x-auto pb-2 -mx-2 hide-scrollbar">
          <div className="flex space-x-2 px-2">
            {categories.map((category) => (
              <motion.button
                key={category}
                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                  category === selectedCategory || (category === 'All' && !selectedCategory)
                    ? 'bg-primary-light text-white' 
                    : 'bg-white text-neutral-dark hover:bg-secondary-light'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCategoryChange(category === 'All' ? '' : category)}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
      
      {/* Filter Panel - Slides in/out */}
      <motion.div
        className="bg-white rounded-lg shadow-md mb-8 overflow-hidden"
        initial={{ height: 0 }}
        animate={{ height: isFilterVisible ? 'auto' : 0 }}
        transition={{ duration: 0.3 }}
      >
        {isFilterVisible && (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Price Range */}
              <div>
                <h3 className="font-medium mb-3 text-neutral-dark">Price Range</h3>
                <div className="flex items-center space-x-4">
                  <input
                    type="number"
                    placeholder="Min"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-light"
                  />
                  <span className="text-gray-500">to</span>
                  <input
                    type="number"
                    placeholder="Max"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-light"
                  />
                </div>
              </div>
              
              {/* Condition */}
              <div>
                <h3 className="font-medium mb-3 text-neutral-dark">Condition</h3>
                <div className="space-y-2">
                  {['New', 'Like New', 'Good', 'Fair'].map((condition) => (
                    <div key={condition} className="flex items-center">
                      <input
                        type="checkbox"
                        id={`condition-${condition}`}
                        className="w-4 h-4 text-primary-light focus:ring-primary-light rounded"
                      />
                      <label htmlFor={`condition-${condition}`} className="ml-2 text-gray-700">
                        {condition}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Eco-Friendly */}
              <div>
                <h3 className="font-medium mb-3 text-neutral-dark">Sustainability</h3>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="eco-friendly"
                      className="w-4 h-4 text-primary-light focus:ring-primary-light rounded"
                    />
                    <label htmlFor="eco-friendly" className="ml-2 text-gray-700">
                      Eco-Friendly
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="recycled"
                      className="w-4 h-4 text-primary-light focus:ring-primary-light rounded"
                    />
                    <label htmlFor="recycled" className="ml-2 text-gray-700">
                      Recycled Materials
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="organic"
                      className="w-4 h-4 text-primary-light focus:ring-primary-light rounded"
                    />
                    <label htmlFor="organic" className="ml-2 text-gray-700">
                      Organic
                    </label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end mt-6 pt-4 border-t border-gray-100">
              <button className="px-4 py-2 bg-white border border-gray-300 rounded-md text-neutral-dark mr-2">
                Reset
              </button>
              <button className="px-4 py-2 bg-primary-light text-white rounded-md">
                Apply Filters
              </button>
            </div>
          </div>
        )}
      </motion.div>
      
      {/* Loading State */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <motion.div 
              key={item}
              className="aspect-[3/4] rounded-xl overflow-hidden shimmer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      ) : (
        <>
          {/* Product Grid */}
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {filteredProducts.map((product) => (
              <motion.div key={product.id} variants={childVariants}>
                <ProductCard 
                  product={product}
                  onClick={() => onProductClick(product)}
                  onToggleFavorite={() => onToggleFavorite(product)}
                  onAddToCart={() => onAddToCart(product)}
                />
              </motion.div>
            ))}
          </motion.div>
          
          {/* Load More Button */}
          <div className="mt-12 text-center">
            <motion.button
              className="px-6 py-3 bg-white border border-primary-light text-primary-light rounded-md inline-flex items-center"
              whileHover={{ scale: 1.05, backgroundColor: '#f9f9f9' }}
              whileTap={{ scale: 0.98 }}
            >
              Load More
              <ChevronDown size={16} className="ml-2" />
            </motion.button>
          </div>
        </>
      )}
    </div>
  );
};

export default ProductList;
