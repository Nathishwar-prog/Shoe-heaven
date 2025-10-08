import React, { useMemo } from 'react';
import type { CartItem, Shoe } from '../types';
import CartItemComponent from './CartItem';
import { CartIcon } from './icons';

interface ShoppingCartProps {
  items: CartItem[];
  onAdd: (shoe: Shoe) => void;
  onRemove: (shoeId: number) => void;
  onRequestRemoveCompletely: (item: CartItem) => void;
  onClearCart: () => void;
}

const ShoppingCart: React.FC<ShoppingCartProps> = ({ items, onAdd, onRemove, onRequestRemoveCompletely, onClearCart }) => {
  const totalPrice = useMemo(() => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [items]);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 sticky top-28">
      <h2 className="text-2xl font-semibold mb-4 flex items-center">
        <CartIcon className="mr-2"/>
        Your Cart
      </h2>
      {items.length === 0 ? (
        <p className="text-gray-500">Your cart is empty. Start shopping!</p>
      ) : (
        <>
          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {items.map(item => (
              <CartItemComponent 
                key={item.id} 
                item={item} 
                onAdd={onAdd}
                onRemove={onRemove}
                onRequestRemoveCompletely={onRequestRemoveCompletely}
              />
            ))}
          </div>
          <div className="mt-6 pt-6 border-t">
            <div className="flex justify-between items-center text-lg font-semibold">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <button className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg mt-4 hover:bg-blue-700 transition-colors duration-300">
              Proceed to Checkout
            </button>
            <button 
                onClick={onClearCart}
                className="w-full text-center text-red-500 font-medium py-2 mt-2 text-sm hover:text-red-700 transition-colors duration-200"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ShoppingCart;