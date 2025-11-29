import React, { useState } from 'react';
import { Button } from './Button';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';
import { useCart } from './CartContext';
import { DISHES } from '../data';
import { Dish } from '../types';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { totalItems, setIsCartOpen } = useCart();

  const links = ['Home', 'Menu', 'About Us', 'Service', 'Blog', 'Contact'];

  const filteredDishes = searchQuery 
    ? DISHES.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const handleDishClick = (id: string) => {
    setSearchQuery('');
    setIsSearchActive(false);
    const element = document.getElementById('menu');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed w-full z-40 bg-white/90 backdrop-blur-md top-0 left-0 transition-all duration-300 border-b border-gray-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer relative z-50">
            <div className="w-10 h-10 bg-brand-green rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md">
              T
            </div>
            <span className="font-display font-bold text-2xl text-brand-green hidden sm:block">ThaiChef</span>
          </div>

          {/* Desktop Menu - Hidden if search is active */}
          {!isSearchActive && (
            <div className="hidden md:flex space-x-8 items-center">
              {links.map((link) => (
                <a 
                  key={link} 
                  href={`#${link.toLowerCase().replace(' ', '-')}`} 
                  className={`text-sm font-medium transition-colors hover:text-brand-green ${link === 'Menu' ? 'text-brand-green font-semibold' : 'text-gray-600'}`}
                >
                  {link}
                </a>
              ))}
            </div>
          )}

          {/* Search Bar - Desktop */}
          <div className={`hidden md:flex flex-1 max-w-md mx-8 transition-all duration-300 ${isSearchActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none absolute'}`}>
             <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text"
                  placeholder="Search for dishes..." 
                  className="w-full bg-gray-100 rounded-full py-2 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus={isSearchActive}
                />
                <button 
                  onClick={() => setIsSearchActive(false)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={16} />
                </button>

                {/* Search Results Dropdown */}
                {searchQuery && (
                  <div className="absolute top-full mt-2 left-0 w-full bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                    {filteredDishes.length > 0 ? (
                      filteredDishes.map(dish => (
                        <div 
                          key={dish.id} 
                          className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer transition-colors"
                          onClick={() => handleDishClick(dish.id)}
                        >
                          <img src={dish.image} alt={dish.name} className="w-10 h-10 rounded-full object-cover" />
                          <div>
                            <p className="font-medium text-sm text-gray-900">{dish.name}</p>
                            <p className="text-xs text-brand-green">${dish.price.toFixed(2)}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 text-center text-sm text-gray-500">No dishes found</div>
                    )}
                  </div>
                )}
             </div>
          </div>

          {/* Icons Area */}
          <div className="flex items-center gap-4 relative z-50">
            
            {/* Search Toggle */}
            {!isSearchActive && (
              <button 
                onClick={() => setIsSearchActive(true)}
                className="hidden md:flex p-2 text-gray-600 hover:text-brand-green transition-colors rounded-full hover:bg-gray-50"
              >
                <Search size={22} />
              </button>
            )}

            {/* Cart Icon */}
            <button 
              className="relative p-2 text-gray-600 hover:text-brand-green transition-colors rounded-full hover:bg-gray-50"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag size={22} />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-brand-green text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-600 hover:text-brand-green focus:outline-none"
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white shadow-lg py-4 px-4 flex flex-col space-y-4 border-t border-gray-100">
           {/* Mobile Search */}
           <div className="relative">
              <input 
                 type="text" 
                 placeholder="Search..." 
                 className="w-full bg-gray-50 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-1 focus:ring-brand-green"
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
           </div>
           
           {/* Mobile Results */}
           {searchQuery && (
              <div className="bg-gray-50 rounded-xl overflow-hidden">
                 {filteredDishes.map(dish => (
                    <div 
                      key={dish.id} 
                      className="p-3 border-b border-gray-200 last:border-0 flex items-center gap-3"
                      onClick={() => handleDishClick(dish.id)}
                    >
                      <img src={dish.image} alt={dish.name} className="w-8 h-8 rounded-full object-cover" />
                      <span className="text-sm font-medium">{dish.name}</span>
                    </div>
                 ))}
              </div>
           )}

          {links.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase().replace(' ', '-')}`} 
              className="text-gray-700 hover:text-brand-green font-medium block py-2 border-b border-gray-50 last:border-0"
              onClick={() => setIsOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};
