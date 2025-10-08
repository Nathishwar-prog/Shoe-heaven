import React, { useState, useMemo } from 'react';
import type { Shoe, CartItem as CartItemType, SortOrder } from './types';
import { SHOES } from './constants';
import ShoeCard from './components/ShoeCard';
import ShoppingCart from './components/ShoppingCart';
import ConfirmationModal from './components/ConfirmationModal';
import { CartIcon } from './components/icons';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItemType[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');
  const [itemToRemove, setItemToRemove] = useState<CartItemType | null>(null);

  // --- Cart Handlers ---
  const handleAddToCart = (shoeToAdd: Shoe) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === shoeToAdd.id);
      
      // Do not add if out of stock
      if (shoeToAdd.stock <= (existingItem?.quantity || 0)) {
        return prevItems;
      }

      if (existingItem) {
        return prevItems.map(item =>
          item.id === shoeToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...shoeToAdd, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (shoeId: number) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === shoeId);
      if (existingItem && existingItem.quantity > 1) {
        return prevItems.map(item =>
          item.id === shoeId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      // If quantity is 1, prepare for complete removal via modal
      const item = prevItems.find(item => item.id === shoeId);
      if (item) {
        setItemToRemove(item);
      }
      return prevItems;
    });
  };

  const handleRequestRemoveItem = (item: CartItemType) => {
    setItemToRemove(item);
  };
  
  const handleConfirmRemoveItem = () => {
    if (itemToRemove) {
      setCartItems(prevItems => prevItems.filter(item => item.id !== itemToRemove.id));
    }
    setItemToRemove(null);
  };

  const handleClearCart = () => {
    if (cartItems.length > 0 && window.confirm('Are you sure you want to clear your cart?')) {
        setCartItems([]);
    }
  };

  // --- Derived State ---
  const totalItems = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  const categories = useMemo(() => ['All', ...new Set(SHOES.map(s => s.category))], []);

  const filteredAndSortedShoes = useMemo(() => {
    let result = [...SHOES];
    
    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter(shoe => shoe.category === selectedCategory);
    }

    // Sort
    switch (sortOrder) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }
    
    return result;
  }, [selectedCategory, sortOrder]);


  return (
    <div className="font-sans text-gray-800">
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800">Shoe Haven</h1>
          <div className="relative">
            <CartIcon />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                {totalItems}
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
              <h2 className="text-2xl font-semibold">Our Collection</h2>
              <div className="flex items-center gap-4">
                <label htmlFor="sort-order" className="text-sm font-medium text-gray-600">Sort by:</label>
                <select 
                    id="sort-order"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                    className="border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="default">Relevance</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
                {categories.map(category => (
                    <button 
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                            selectedCategory === category
                                ? 'bg-gray-800 text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredAndSortedShoes.map(shoe => (
                <ShoeCard key={shoe.id} shoe={shoe} onAddToCart={handleAddToCart} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
             <ShoppingCart 
                items={cartItems} 
                onAdd={handleAddToCart}
                onRemove={handleRemoveFromCart}
                onRequestRemoveCompletely={handleRequestRemoveItem}
                onClearCart={handleClearCart}
             />
          </div>
        </div>
      </main>
       <footer className="bg-white mt-12 py-6">
          <div className="container mx-auto text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} Shoe Haven. All rights reserved.</p>
          </div>
        </footer>
        
        <ConfirmationModal
            isOpen={!!itemToRemove}
            onClose={() => setItemToRemove(null)}
            onConfirm={handleConfirmRemoveItem}
            title="Remove Item"
        >
            Are you sure you want to remove <span className="font-bold">{itemToRemove?.name}</span> from your cart?
        </ConfirmationModal>
    </div>
  );
};

export default App;