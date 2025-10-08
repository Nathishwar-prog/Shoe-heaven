import React, { useState } from 'react';
import type { Shoe } from '../types';
import { PlusIcon, CheckIcon } from './icons';

interface ShoeCardProps {
  shoe: Shoe;
  onAddToCart: (shoe: Shoe) => void;
}

const ShoeCard: React.FC<ShoeCardProps> = ({ shoe, onAddToCart }) => {
  const [isAdded, setIsAdded] = useState(false);
  const isOutOfStock = shoe.stock === 0;

  const handleAddToCartClick = () => {
    if (isOutOfStock) return;
    onAddToCart(shoe);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1500);
  };

  return (
    <div className={`bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out flex flex-col ${isOutOfStock ? 'filter grayscale' : ''}`}>
      <div className="relative">
        <img src={shoe.imageUrl} alt={shoe.name} className="w-full h-48 object-cover" />
        {isOutOfStock && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                <span className="text-white font-bold text-lg px-4 py-2 rounded-md border-2 border-white">Out of Stock</span>
            </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex-grow">
            <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">{shoe.category}</span>
            <h3 className="text-lg font-semibold my-2">{shoe.name}</h3>
        </div>
        <div className="flex justify-between items-center mt-2">
          <p className="text-xl font-bold text-gray-800">${shoe.price.toFixed(2)}</p>
          <button
            onClick={handleAddToCartClick}
            disabled={isAdded || isOutOfStock}
            className={`text-white p-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-opacity-50 flex items-center justify-center ${
              isAdded 
                ? 'bg-green-500 focus:ring-green-400 cursor-not-allowed' 
                : isOutOfStock
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gray-800 hover:bg-gray-700 focus:ring-gray-500'
            }`}
            aria-label={isAdded ? `Added ${shoe.name} to cart` : `Add ${shoe.name} to cart`}
          >
            {isAdded ? <CheckIcon /> : <PlusIcon />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShoeCard;