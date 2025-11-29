import React from 'react';
import { Button } from './Button';

const RECIPES = [
  { title: 'Thai Green Chicken Curry', img: 'https://images.unsplash.com/photo-1626804475297-411d863b374d?auto=format&fit=crop&w=400&q=80' },
  { title: 'Gai Pad Med Mamuang', img: 'https://images.unsplash.com/photo-1562967960-f55492856c80?auto=format&fit=crop&w=400&q=80' },
  { title: 'Pad Thai', img: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=400&q=80' },
  { title: 'Thai Pomelo Salad', img: 'https://images.unsplash.com/photo-1505253304499-671c55fb57fe?auto=format&fit=crop&w=400&q=80' }
];

export const RecipesSection: React.FC = () => {
  return (
    <section id="about-us" className="py-20 bg-brand-light relative overflow-hidden">
      {/* Decorative dashed line top */}
      <div className="absolute top-0 left-0 w-full border-t-2 border-dashed border-gray-300"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text Content */}
          <div className="space-y-8 order-2 lg:order-1">
             <div className="space-y-4">
               <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 leading-tight">
                 We Believe In Quality Food <br /> And Accredited Chefs
               </h2>
               <p className="text-gray-500 leading-relaxed">
                 Food is good; we can all agree on that. But what's better than just uploading sensual photos of delectable food is inserting fitting captions with them? This, my friend, is the purpose of this listing.
               </p>
               <p className="text-gray-500 leading-relaxed">
                 If you're into taking photos of your food before you indulge, and uploading them online, then these quotes and captions will suit your palate well.
               </p>
             </div>
             <Button>Learn More</Button>
          </div>

          {/* Right Recipes Grid */}
          <div className="order-1 lg:order-2">
            <h3 className="text-2xl font-display font-bold mb-8 text-gray-900">Our Top Recipes</h3>
            <div className="grid grid-cols-2 gap-6">
              {RECIPES.map((item, idx) => (
                <div key={idx} className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden mb-3 relative group">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <button className="absolute bottom-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center text-brand-green shadow-sm text-lg">+</button>
                  </div>
                  <h4 className="font-bold text-sm text-gray-900">{item.title}</h4>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-2">Delicious mild roasted flavors with aromatic basil leaves.</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};