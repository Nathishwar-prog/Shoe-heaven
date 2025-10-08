import React from 'react';
import type { CartItem, Shoe } from '../types';
import { PlusIcon, MinusIcon, TrashIcon } from './icons';

interface CartItemProps {
  item: CartItem;
  onAdd: (shoe: Shoe) => void;
  onRemove: (shoeId: number) => void;
  onRequestRemoveCompletely: (item: CartItem) => void;
}

const CartItemComponent: React.FC<CartItemProps> = ({ item, onAdd, onRemove, onRequestRemoveCompletely }) => {
  const atMaxStock = item.quantity >= item.stock;

  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-200 last:border-b-0 animate-fade-in">
      <div className="flex items-center">
        <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-md mr-4" />
        <div>
          <p className="font-semibold">{item.name}</p>
          <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
          {atMaxStock && <p className="text-xs text-orange-500">Max stock reached</p>}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center border border-gray-200 rounded-md">
            <button 
              onClick={() => onRemove(item.id)}
              className="p-1 text-gray-500 hover:text-gray-800 transition-colors"
              aria-label={`Remove one ${item.name}`}
            >
              <MinusIcon />
            </button>
            <span className="mx-2 w-4 text-center font-medium">{item.quantity}</span>
            <button 
              onClick={() => onAdd(item)}
              disabled={atMaxStock}
              className={`p-1 transition-colors ${atMaxStock ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:text-gray-800'}`}
              aria-label={`Add one ${item.name}`}
            >
              <PlusIcon />
            </button>
        </div>
        <button 
          onClick={() => onRequestRemoveCompletely(item)}
          className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-100 rounded-full transition-all"
          aria-label={`Remove ${item.name} from cart`}
        >
          <TrashIcon />
        </button>
      </div>
    </div>
  );
};

export default CartItemComponent;