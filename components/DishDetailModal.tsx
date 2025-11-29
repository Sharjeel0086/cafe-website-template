import React from 'react';
import { Dish } from '../types';
import { Button } from './Button';
import { X, Clock, Flame, Star } from 'lucide-react';
import { useCart } from './CartContext';

interface DishDetailModalProps {
  dish: Dish | null;
  isOpen: boolean;
  onClose: () => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({ dish, isOpen, onClose }) => {
  const { addToCart } = useCart();

  if (!isOpen || !dish) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-4xl overflow-hidden relative z-10 animate-fade-in-up flex flex-col md:flex-row">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-white/50 hover:bg-white rounded-full transition-colors"
        >
          <X size={24} />
        </button>

        {/* Image Side */}
        <div className="w-full md:w-1/2 bg-gray-50 p-10 flex items-center justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full bg-brand-green/5 rounded-bl-full transform translate-x-10 -translate-y-10"></div>
          <img 
            src={dish.image} 
            alt={dish.name}
            className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full shadow-2xl relative z-10"
          />
        </div>

        {/* Content Side */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-2">
             <div className="flex text-yellow-400">
               {[...Array(5)].map((_, i) => (
                 <Star key={i} size={16} className={i < Math.round(dish.rating) ? 'fill-current' : 'text-gray-300'} />
               ))}
             </div>
             <span className="text-sm text-gray-500">({dish.rating} ratings)</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">{dish.name}</h2>
          <p className="text-gray-500 leading-relaxed mb-6">
            {dish.description}
          </p>

          <div className="flex gap-6 mb-8">
            <div className="flex items-center gap-2 text-gray-600">
               <Clock size={20} className="text-brand-green" />
               <span className="font-medium">{dish.time || '20 min'}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
               <Flame size={20} className="text-brand-green" />
               <span className="font-medium">{dish.calories || 350} kcal</span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-auto">
            <span className="text-3xl font-bold text-gray-900">${dish.price.toFixed(2)}</span>
            <Button onClick={() => { addToCart(dish); onClose(); }}>
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
