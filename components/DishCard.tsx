import React, { useState } from 'react';
import { Dish } from '../types';
import { Button } from './Button';
import { Star, Eye } from 'lucide-react';
import { useCart } from './CartContext';
import { DishDetailModal } from './DishDetailModal';

interface DishCardProps {
  dish: Dish;
}

export const DishCard: React.FC<DishCardProps> = ({ dish }) => {
  const { addToCart } = useCart();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  return (
    <>
      <div className="relative pt-24 group">
        {/* Card Body */}
        <div className="bg-white rounded-[30px] p-6 text-center shadow-soft hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-gray-50 relative z-10 h-full flex flex-col justify-end">
          
          {/* Quick View Button - Appears on Hover */}
          <button 
            onClick={() => setIsQuickViewOpen(true)}
            className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full shadow-md text-gray-400 hover:text-brand-green hover:shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-30 transform translate-y-2 group-hover:translate-y-0"
            title="Quick View"
          >
            <Eye size={20} />
          </button>

          {/* Floating Image Container */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-48 h-48 z-20 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
            {/* Green Paint Splash Background behind image */}
            <div className="absolute inset-0 text-brand-green/10 group-hover:text-brand-green/20 scale-125 z-0 transition-colors duration-500">
               <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full fill-current">
                  <path d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.7C91.4,-34.3,98.1,-19.6,95.8,-5.8C93.5,8,82.2,20.9,71,32C59.8,43.1,48.7,52.4,36.7,60.1C24.7,67.8,11.8,73.9,-0.6,74.9C-13,75.9,-25.1,71.8,-37.2,65.3C-49.3,58.8,-61.4,49.9,-70.6,38.2C-79.8,26.5,-86.1,12,-85.2,-2.2C-84.3,-16.4,-76.2,-30.3,-65.7,-41.2C-55.2,-52.1,-42.3,-60,-29.4,-67.9C-16.5,-75.8,-3.6,-83.7,10.1,-82.9L23.8,-82.1Z" transform="translate(100 100)" />
               </svg>
            </div>
            <img 
              src={dish.image} 
              alt={dish.name}
              className="w-full h-full object-cover rounded-full shadow-lg group-hover:shadow-xl transition-shadow duration-500 relative z-10"
              onClick={() => setIsQuickViewOpen(true)}
              style={{ cursor: 'pointer' }}
            />
          </div>

          <div className="mt-24 space-y-3">
            <h3 
              className="font-display font-bold text-2xl text-gray-900 cursor-pointer hover:text-brand-green transition-colors"
              onClick={() => setIsQuickViewOpen(true)}
            >
              {dish.name}
            </h3>
            
            <div className="flex justify-center space-x-1">
               {[1,2,3,4,5].map((s) => (
                  <Star key={s} size={16} className={`${s <= Math.round(dish.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
               ))}
            </div>

            <p className="text-gray-500 text-sm px-2 line-clamp-2">{dish.description}</p>
            
            <div className="flex items-center justify-between pt-4 px-2">
              <span className="font-bold text-xl text-gray-900">${dish.price.toFixed(2)}</span>
              <Button 
                size="sm" 
                variant="outline" 
                className="!rounded-full !px-6 text-xs border-gray-300 text-gray-600 hover:border-brand-green hover:bg-brand-green hover:text-white transition-all active:scale-95"
                onClick={() => addToCart(dish)}
              >
                Add To Cart
              </Button>
            </div>
          </div>
        </div>
      </div>

      <DishDetailModal 
        dish={dish} 
        isOpen={isQuickViewOpen} 
        onClose={() => setIsQuickViewOpen(false)} 
      />
    </>
  );
};
