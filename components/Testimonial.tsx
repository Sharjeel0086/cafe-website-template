import React from 'react';
import { Star } from 'lucide-react';

export const Testimonial: React.FC = () => {
  return (
    <section id="blog" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content - Testimonial */}
          <div>
            <h2 className="text-3xl font-display font-bold mb-12">What Our Customer Say?</h2>
            
            <div className="bg-brand-light p-8 rounded-3xl relative">
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} size={18} className="fill-yellow-400 text-yellow-400"/>)}
              </div>
              <p className="text-gray-600 italic mb-6 leading-relaxed">
                "I was 10 yrs old lucky we go for dinner one day and breakfast another. The dinner menu is varied enough for a family like mine that has only one seafood eater. The pasta and pizza are delicious! The breakfast menu is equally varied. I could have ordered at least 6 items on the menu."
              </p>
              
              <div className="flex items-center gap-4">
                <img 
                  src="https://randomuser.me/api/portraits/men/32.jpg" 
                  alt="User" 
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h5 className="font-bold text-gray-900">Aryan Lion</h5>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">Creative Director</span>
                </div>
                
                <div className="ml-auto flex gap-2">
                  <button className="p-2 rounded-full border border-gray-300 hover:border-brand-green hover:text-brand-green transition-colors">
                     <span className="sr-only">Previous</span>
                     ←
                  </button>
                   <button className="p-2 rounded-full border border-gray-300 hover:border-brand-green hover:text-brand-green transition-colors">
                     <span className="sr-only">Next</span>
                     →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Featured Dish Promo */}
          <div className="relative group perspective-1000">
             <div className="relative z-10 w-3/4 mx-auto lg:ml-auto">
               <div className="relative aspect-square">
                 {/* Green splash bg */}
                 <div className="absolute inset-0 bg-brand-green/20 rounded-full blur-2xl scale-90"></div>
                 {/* Discount Badge */}
                 <div className="absolute top-0 right-0 z-20 bg-white p-1 rounded-full shadow-lg">
                    <div className="bg-brand-green text-white w-16 h-16 rounded-full flex flex-col items-center justify-center font-bold text-center leading-none">
                      <span className="text-xs font-normal">UP TO</span>
                      <span className="text-xl">50%</span>
                      <span className="text-[10px] font-normal">OFF</span>
                    </div>
                 </div>
                 
                 <img 
                    src="https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=600&q=80" 
                    alt="Featured Ramen" 
                    className="w-full h-full object-cover rounded-full border-4 border-white shadow-2xl relative z-10"
                 />
               </div>
               {/* Decorative paint strokes behind */}
               <div className="absolute -bottom-10 -right-10 w-full h-full bg-brand-green rounded-full -z-10 opacity-20 blur-3xl"></div>
             </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};