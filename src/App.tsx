import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ProductList from './components/features/products/ProductList';
import ProductDetailView from './components/features/products/ProductDetailView';
import ShoppingCart from './components/features/cart/ShoppingCart';
import LoginForm from './components/features/auth/LoginForm';
import type { Product, CartItem, User, AuthFormData } from './types/index';
import { generateAvatarUrl } from './utils/helpers';

// Mock data
const generateMockProducts = (): Product[] => {
  const sellers: User[] = [
    {
      id: '1',
      name: 'Alice Green',
      email: 'alice@example.com',
      avatar: generateAvatarUrl('Alice Green'),
      joinedDate: new Date('2024-01-15'),
      stats: {
        totalSales: 48,
        totalListings: 62,
        averageRating: 4.8
      }
    },
    {
      id: '2',
      name: 'Bob Smith',
      email: 'bob@example.com',
      avatar: generateAvatarUrl('Bob Smith'),
      joinedDate: new Date('2024-03-22'),
      stats: {
        totalSales: 12,
        totalListings: 18,
        averageRating: 4.5
      }
    }
  ];

  const products: Product[] = [
    {
      id: '1',
      title: 'Handcrafted Bamboo Desk Organizer',
      description: 'Keep your workspace tidy with this eco-friendly bamboo desk organizer. Features multiple compartments for all your essentials. Made from sustainable bamboo.',
      price: 34.99,
      images: [
        'https://images.unsplash.com/photo-1577401239170-897942555fb3?w=600&q=80',
        'https://images.unsplash.com/photo-1595426526252-8757f3da314d?w=600&q=80',
        'https://images.unsplash.com/photo-1618220252344-8ec99ec624b1?w=600&q=80'
      ],
      category: 'Home Decor',
      condition: 'New',
      seller: sellers[0],
      location: 'Portland, OR',
      listedDate: new Date('2024-08-15'),
      isEcoFriendly: true,
      ecoAttributes: ['Sustainable Materials', 'Biodegradable', 'Plastic-Free Packaging'],
      status: 'Active',
      tags: ['bamboo', 'desk organizer', 'sustainable', 'office'],
      reviews: [
        {
          id: '101',
          author: sellers[1],
          rating: 5,
          comment: "Beautiful craftsmanship and exactly as described. Loving how it organized my desk!",
          date: new Date('2024-08-30')
        }
      ]
    },
    {
      id: '2',
      title: 'Vintage Denim Jacket - Upcycled with Custom Embroidery',
      description: 'One-of-a-kind vintage denim jacket with hand-embroidered botanical designs. Upcycled from high-quality second-hand denim, size M. Each stitch tells a story!',
      price: 89.99,
      images: [
        'https://images.unsplash.com/photo-1525134479668-1bee5c7c6845?w=600&q=80',
        'https://images.unsplash.com/photo-1566598359009-ff58b7862102?w=600&q=80',
        'https://images.unsplash.com/photo-1579639782539-15cc6c7a2a11?w=600&q=80'
      ],
      category: 'Fashion',
      condition: 'Good',
      seller: sellers[1],
      location: 'Austin, TX',
      listedDate: new Date('2024-08-10'),
      isEcoFriendly: true,
      ecoAttributes: ['Upcycled', 'Second-hand', 'Zero-waste'],
      status: 'Active',
      tags: ['vintage', 'denim', 'embroidery', 'upcycled', 'fashion'],
      reviews: []
    },
    {
      id: '3',
      title: 'Refurbished iPad Pro 11" (2022) - Perfect Condition',
      description: 'Professionally refurbished iPad Pro 11" (2022 model) with M2 chip. Includes charger and protective case. 256GB storage, Space Gray. Battery health at 98%.',
      price: 649.99,
      images: [
        'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80',
        'https://images.unsplash.com/photo-1605170439002-90845e8c0137?w=600&q=80'
      ],
      category: 'Electronics',
      condition: 'Like New',
      seller: sellers[0],
      location: 'Seattle, WA',
      listedDate: new Date('2024-08-28'),
      isEcoFriendly: true,
      ecoAttributes: ['Refurbished', 'Extended Product Lifecycle'],
      status: 'Active',
      tags: ['ipad', 'apple', 'tablet', 'refurbished', 'tech'],
      reviews: []
    },
    {
      id: '4',
      title: 'Reclaimed Wood Coffee Table - Industrial Style',
      description: 'Handmade coffee table crafted from reclaimed barn wood with industrial steel legs. Each piece is unique with natural wood variations. Dimensions: 40"L x 24"W x 18"H.',
      price: 249.99,
      images: [
        'https://images.unsplash.com/photo-1593640938042-24f7b114b323?w=600&q=80',
        'https://images.unsplash.com/photo-1592839637506-83519ed2447b?w=600&q=80',
        'https://images.unsplash.com/photo-1631135320794-fce755c13926?w=600&q=80'
      ],
      category: 'Furniture',
      condition: 'New',
      seller: sellers[1],
      location: 'Denver, CO',
      listedDate: new Date('2024-08-05'),
      isEcoFriendly: true,
      ecoAttributes: ['Reclaimed Materials', 'Handcrafted', 'Locally Made'],
      status: 'Active',
      tags: ['coffee table', 'reclaimed wood', 'industrial', 'furniture'],
      reviews: [
        {
          id: '102',
          author: sellers[0],
          rating: 5,
          comment: "Absolutely stunning piece! The craftsmanship is exceptional and it's exactly as described.",
          date: new Date('2024-08-25')
        },
        {
          id: '103',
          author: {
            id: '3',
            name: 'Charlie Brown',
            email: 'charlie@example.com',
            joinedDate: new Date('2023-12-10')
          },
          rating: 4,
          comment: "Beautiful table that fits perfectly in my living room. Shipping took a bit longer than expected.",
          date: new Date('2024-08-20')
        }
      ]
    },
  ];

  // Generate more products by cloning and modifying the existing ones
  const moreProducts: Product[] = [];
  
  for (let i = 0; i < 8; i++) {
    const sourceProduct = products[i % products.length];
    moreProducts.push({
      ...sourceProduct,
      id: `generated-${i + 5}`,
      title: `${sourceProduct.title} - Variant ${i + 1}`,
      price: sourceProduct.price * (0.9 + Math.random() * 0.3), // Vary price by ±20%
      images: [...sourceProduct.images],
      reviews: []
    });
  }

  return [...products, ...moreProducts];
};

function App() {
  const [view, setView] = useState<'products' | 'productDetail' | 'cart' | 'login'>('products');
  const [products] = useState<Product[]>(generateMockProducts());
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);

  const handleAddToCart = (item: CartItem) => {
    // Check if item already exists in cart
    const existingItemIndex = cartItems.findIndex(
      cartItem => cartItem.product.id === item.product.id
    );
    
    if (existingItemIndex >= 0) {
      // Update quantity if item exists
      const updatedItems = [...cartItems];
      updatedItems[existingItemIndex].quantity += item.quantity;
      setCartItems(updatedItems);
    } else {
      // Add new item
      setCartItems([...cartItems, item]);
    }
    
    // Show cart view
    setView('cart');
  };
  
  const handleRemoveFromCart = (productId: string) => {
    setCartItems(cartItems.filter(item => item.product.id !== productId));
  };
  
  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCartItems(cartItems.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    ));
  };
  
  const handleToggleFavorite = (product: Product) => {
    // This would typically update a favorites list in state
    console.log('Toggled favorite for:', product.title);
  };
  
  const handleLogin = (data: AuthFormData) => {
    setIsLoggedIn(true);
    setView('products');
  };
  
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setView('productDetail');
  };
  
  // Loading screen
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-secondary-light">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="mb-6">
            <motion.h1 
              className="text-3xl font-bold text-primary-dark"
              animate={{ 
                opacity: [0.5, 1, 0.5],
                scale: [0.98, 1, 0.98]
              }}
              transition={{ 
                repeat: Infinity,
                duration: 2 
              }}
            >
              Eco<span className="text-accent">Finds</span>
            </motion.h1>
            <div className="text-sm text-neutral-dark mt-2">Sustainable marketplace</div>
          </div>
          <div className="w-16 h-1 bg-primary-light mx-auto relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-accent"
              animate={{ x: [-100, 100] }}
              transition={{ 
                repeat: Infinity,
                duration: 1.5,
                ease: "easeInOut" 
              }}
              style={{ width: '50%' }}
            />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-secondary-light">
      <Header 
        isLoggedIn={isLoggedIn} 
        cartItemCount={cartItems.reduce((total, item) => total + item.quantity, 0)}
        onCartClick={() => setView('cart')}
        onLoginClick={() => setView('login')}
        onLogoClick={() => setView('products')}
      />
      
      <main className="flex-grow py-6">
        <AnimatePresence mode="wait">
          {view === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="container mx-auto px-4"
            >
              <ProductList 
                products={products}
                onProductClick={handleProductClick}
                onToggleFavorite={handleToggleFavorite}
                onAddToCart={(product: Product) => handleAddToCart({ product, quantity: 1 })}
              />
            </motion.div>
          )}
          
          {view === 'productDetail' && selectedProduct && (
            <motion.div
              key="product-detail"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="container mx-auto px-4"
            >
              <ProductDetailView 
                product={selectedProduct}
                onAddToCart={(quantity: number) => handleAddToCart({ product: selectedProduct, quantity })}
                onBackClick={() => setView('products')}
                onToggleFavorite={() => handleToggleFavorite(selectedProduct)}
              />
            </motion.div>
          )}
          
          {view === 'cart' && (
            <motion.div
              key="cart"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="container mx-auto px-4"
            >
              <ShoppingCart 
                items={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveFromCart}
                onContinueShopping={() => setView('products')}
                onCheckout={() => isLoggedIn ? console.log('Proceed to checkout') : setView('login')}
              />
            </motion.div>
          )}
          
          {view === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="container mx-auto px-4 max-w-md"
            >
              <LoginForm 
                onLogin={handleLogin}
                onCancel={() => setView('products')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
