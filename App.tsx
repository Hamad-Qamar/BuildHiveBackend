import React, { useState } from 'react';
import { Icons } from './components/Icons';
import { Header, Footer } from './components/Layout';
import { Category, Product, CartItem } from './types';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';

// Construction Categories
const categories: Category[] = [
  { id: '1', name: 'Electronics', icon: <Icons.Electronics className="h-6 w-6 text-orange-500" />, count: 1240, color: 'bg-orange-50' },
  { id: '2', name: 'Power Tools', icon: <Icons.Tools className="h-6 w-6 text-red-500" />, count: 8500, color: 'bg-red-50' },
  { id: '3', name: 'Hand Tools', icon: <Icons.Tools className="h-6 w-6 text-yellow-500" />, count: 15200, color: 'bg-yellow-50' },
  { id: '4', name: 'Cement & Fix', icon: <Icons.Cement className="h-6 w-6 text-gray-500" />, count: 4200, color: 'bg-gray-50' },
  { id: '5', name: 'Tiles & Flooring', icon: <Icons.Marble className="h-6 w-6 text-cyan-500" />, count: 22000, color: 'bg-cyan-50' },
  { id: '6', name: 'Paint & Decor', icon: <Icons.Paint className="h-6 w-6 text-purple-500" />, count: 6300, color: 'bg-purple-50' },
];

// Small/Medium Construction Products Mock Data
const constructionProducts: Product[] = [
  {
    id: 'p-1',
    title: "DeWalt 20V Max Cordless Drill Kit",
    author: "DeWalt",
    price: 45000,
    originalPrice: 52000,
    sales: 890,
    rating: 5,
    category: 'Power Tools',
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    description: "Compact, lightweight design fits into tight areas. High performance motor delivers 300 unit watts out (UWO) of power ability completing a wide range of applications.",
    stock: 120
  },
  {
    id: 'p-2',
    title: "Bosch Professional Angle Grinder",
    author: "Bosch",
    price: 18500,
    originalPrice: 22000,
    sales: 650,
    rating: 4.7,
    category: 'Electronics',
    image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    description: "Heavy duty angle grinder for cutting and grinding metal and stone. Features restart protection and soft start.",
    stock: 85
  },
  {
    id: 'p-3',
    title: "Digital Laser Distance Meter 50m",
    author: "Leica Geosystems",
    price: 12000,
    sales: 150,
    rating: 4.9,
    category: 'Electronics',
    image: "https://images.unsplash.com/photo-1581092921461-eab6245b0262?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    description: "Precise and reliable laser measurement up to 50 meters. Features area, volume, and Pythagoras functions.",
    stock: 45
  },
  {
    id: 'p-4',
    title: "Premium Portland Cement (50kg Bag)",
    author: "Lucky Cement",
    price: 1250,
    originalPrice: 1350,
    sales: 15400,
    rating: 4.8,
    category: 'Cement & Fix',
    image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    description: "High-quality Ordinary Portland Cement suitable for all general construction purposes including concrete, mortar, and screeds.",
    stock: 5000
  },
  {
    id: 'p-5',
    title: "Heavy Duty Claw Hammer (16oz)",
    author: "Stanley",
    price: 1850,
    sales: 3200,
    rating: 4.6,
    category: 'Hand Tools',
    image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    description: "Fiberglass handle for durability and shock reduction. Forged high-carbon steel head.",
    stock: 150
  },
  {
    id: 'p-6',
    title: "Ceramic Floor Tiles (Marble Effect) - Box",
    author: "Shabbir Tiles",
    price: 3200,
    sales: 560,
    rating: 4.6,
    category: 'Tiles & Flooring',
    image: "https://images.unsplash.com/photo-1596253457813-90d57519655d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    description: "Elegant marble-effect ceramic tiles suitable for residential and commercial flooring. Size: 60x60cm. Box covers 1.44 sqm.",
    stock: 1200
  },
  {
    id: 'p-7',
    title: "Industrial Safety Helmet (Yellow)",
    author: "3M Safety",
    price: 2500,
    sales: 2300,
    rating: 4.5,
    category: 'Safety Gear',
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    description: "Durable HDPE shell providing impact protection. 4-point suspension system for comfort and shock absorption.",
    stock: 400
  },
  {
    id: 'p-8',
    title: "Weatherproof Exterior Paint (Gallon)",
    author: "Berger Paints",
    price: 4500,
    originalPrice: 5000,
    sales: 1100,
    rating: 4.7,
    category: 'Paint & Decor',
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    description: "Premium quality exterior emulsion that protects walls from harsh weather conditions. Anti-fungal and anti-algal.",
    stock: 300
  }
];

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([
      { ...constructionProducts[4], quantity: 2 }, // Pre-fill with Hammer
      { ...constructionProducts[3], quantity: 10 } // Pre-fill with Cement
  ]);

  const navigateTo = (page: string, productId?: string) => {
    setCurrentPage(page);
    if (productId) {
      setSelectedProductId(productId);
    }
    window.scrollTo(0, 0);
  };

  const getSelectedProduct = () => {
    if (!selectedProductId) return constructionProducts[0];
    const found = constructionProducts.find(p => p.id === selectedProductId);
    // Fallback if ID not found (e.g. from grid mock ids)
    if (!found && selectedProductId.startsWith('p-grid-')) {
       return constructionProducts[parseInt(selectedProductId.split('-')[2]) % constructionProducts.length];
    }
    return found || constructionProducts[0];
  };

  // Cart Functions
  const addToCart = (product: Product, quantity: number) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
    // Optional: Show a toast notification here
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCart(prevCart => prevCart.map(item => 
      item.id === productId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Header 
        onNavigate={navigateTo} 
        activePage={currentPage} 
        cartItemCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
      />
      
      {currentPage === 'home' && (
        <HomePage 
          onNavigate={navigateTo} 
          categories={categories} 
          mockProducts={constructionProducts} 
        />
      )}

      {currentPage === 'products' && (
        <ProductsPage 
          mockProducts={constructionProducts} 
          onNavigate={navigateTo}
        />
      )}

      {currentPage === 'product-detail' && (
        <ProductDetailPage 
          product={getSelectedProduct()}
          onNavigate={navigateTo}
          onAddToCart={addToCart}
        />
      )}

      {currentPage === 'cart' && (
        <CartPage 
          cartItems={cart}
          onNavigate={navigateTo}
          onRemoveFromCart={removeFromCart}
          onUpdateQuantity={updateQuantity}
        />
      )}

      {currentPage === 'checkout' && (
        <CheckoutPage 
          cartItems={cart}
          onNavigate={navigateTo}
          onPlaceOrder={clearCart}
        />
      )}

      <Footer />
    </div>
  );
};

export default App;
