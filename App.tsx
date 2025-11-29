import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PopularDishes } from './components/PopularDishes';
import { RecipesSection } from './components/RecipesSection';
import { Testimonial } from './components/Testimonial';
import { Footer } from './components/Footer';
import { CartProvider } from './components/CartContext';
import { CartDrawer } from './components/CartDrawer';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <Navbar />
        <main>
          <Hero />
          <PopularDishes />
          <RecipesSection />
          <Testimonial />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}

export default App;
