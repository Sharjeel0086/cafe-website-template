import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-brand-green rounded-full flex items-center justify-center text-white font-bold">T</div>
                <span className="font-display font-bold text-xl text-brand-green">ThaiChef</span>
             </div>
             <p className="text-gray-500 text-sm leading-relaxed mb-6">
               Serving the best Thai cuisine in town with fresh ingredients and accredited chefs.
             </p>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">About</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-brand-green">About Us</a></li>
              <li><a href="#" className="hover:text-brand-green">Features</a></li>
              <li><a href="#" className="hover:text-brand-green">News</a></li>
              <li><a href="#" className="hover:text-brand-green">Menu</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Company</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-brand-green">Why ThaiChef?</a></li>
              <li><a href="#" className="hover:text-brand-green">Partner With Us</a></li>
              <li><a href="#" className="hover:text-brand-green">FAQ</a></li>
              <li><a href="#" className="hover:text-brand-green">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Support</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-brand-green">Account</a></li>
              <li><a href="#" className="hover:text-brand-green">Support Center</a></li>
              <li><a href="#" className="hover:text-brand-green">Feedback</a></li>
              <li><a href="#" className="hover:text-brand-green">Contact Us</a></li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2024 ThaiChef Restaurant. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
             <a href="#" className="hover:text-brand-green">Privacy Policy</a>
             <a href="#" className="hover:text-brand-green">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};