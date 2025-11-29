import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { Play } from 'lucide-react';
import { OrderModal } from './OrderModal';

export const Hero: React.FC = () => {
  const [offsetY, setOffsetY] = useState(0);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-white">
        {/* Decorative Green Shape Background with Parallax */}
        <div 
          className="absolute top-0 right-0 w-[45%] h-[90%] bg-[#63A524] rounded-bl-[200px] z-0 hidden lg:block opacity-90 transition-transform duration-100 ease-out"
          style={{ transform: `translate(50px, -${offsetY * 0.2}px)` }}
        ></div>
        
        {/* Decorative Elements (Leaves/Tomatoes) - Parallax */}
        <img 
          src="https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&w=100&q=80" 
          alt="Basil" 
          className="absolute top-32 left-[45%] w-16 h-16 object-contain rounded-full shadow-lg z-10 hidden lg:block rotate-45 animate-pulse"
          style={{ transform: `translateY(${offsetY * 0.1}px) rotate(45deg)` }}
        />
        <img 
          src="https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?auto=format&fit=crop&w=100&q=80" 
          alt="Tomato" 
          className="absolute bottom-20 left-[35%] w-12 h-12 object-cover rounded-full shadow-md z-10 hidden lg:block -rotate-12"
          style={{ transform: `translateY(-${offsetY * 0.15}px) rotate(-12deg)` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="space-y-8 max-w-2xl fade-in-up">
              <div className="space-y-4">
                 <div className="flex items-center space-x-2">
                   <img src="https://cdn-icons-png.flaticon.com/512/706/706164.png" alt="leaf" className="w-6 h-6 opacity-80" />
                   <span className="text-brand-green font-semibold tracking-wide uppercase text-sm">Delicious & Healthy</span>
                 </div>
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-gray-900 leading-[1.1]">
                  We Serve The Best <span className="text-brand-green">Thai Food</span> In Your Area
                </h1>
                <p className="text-gray-500 text-lg leading-relaxed max-w-md">
                  Experience authentic flavors and fresh ingredients delivered straight to your doorstep.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="shadow-xl shadow-brand-green/20"
                  onClick={() => setIsOrderModalOpen(true)}
                >
                  Order Online
                </Button>
                <Button size="lg" variant="outline" className="group">
                  Search
                </Button>
              </div>
            </div>

            {/* Right Image Content */}
            <div className="relative flex justify-center lg:justify-end mt-10 lg:mt-0">
               {/* The Main Plate */}
               <div className="relative w-[300px] sm:w-[450px] lg:w-[550px] aspect-square floating-plate">
                  <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl scale-90"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1559314809-0d155014e29e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                    alt="Delicious Thai Pasta" 
                    className="w-full h-full object-cover rounded-full shadow-2xl border-4 border-white/50"
                    style={{ maskImage: 'radial-gradient(circle, black 70%, transparent 100%)' }} 
                  />
                  
                  {/* Floating small elements around the plate */}
                  <div className="absolute -top-4 -right-4 w-20 h-20 bg-white rounded-full p-2 shadow-lg flex items-center justify-center animate-bounce duration-[3000ms]">
                     <span className="text-2xl">🌿</span>
                  </div>
                  <div className="absolute bottom-10 -left-6 w-16 h-16 bg-brand-green/90 rounded-full flex items-center justify-center shadow-lg text-white font-bold backdrop-blur-sm">
                     <div className="text-center text-xs leading-tight">
                       <span className="text-lg block">30%</span>
                       OFF
                     </div>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </section>

      <OrderModal isOpen={isOrderModalOpen} onClose={() => setIsOrderModalOpen(false)} />
    </>
  );
};
