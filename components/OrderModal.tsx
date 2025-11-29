import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';
import { DISHES } from '../data';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrderModal: React.FC<OrderModalProps> = ({ isOpen, onClose }) => {
  const [selectedDishId, setSelectedDishId] = useState<string>(DISHES[0]?.id || '');
  const [quantity, setQuantity] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dish = DISHES.find(d => d.id === selectedDishId);
    console.log("Order Placed:", {
      dish: dish?.name,
      quantity,
      customer: formData,
      total: (dish?.price || 0) * quantity
    });
    alert(`Order for ${quantity}x ${dish?.name} placed successfully! Check console for details.`);
    onClose();
  };

  const selectedDish = DISHES.find(d => d.id === selectedDishId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      <div className="bg-white rounded-3xl w-full max-w-lg relative z-10 shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-2xl font-display font-bold text-gray-900">Order Online</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
            <X size={24} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6">
          <form id="order-form" onSubmit={handleSubmit} className="space-y-6">
            
            {/* Dish Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Dish</label>
              <select 
                value={selectedDishId}
                onChange={(e) => setSelectedDishId(e.target.value)}
                className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all"
              >
                {DISHES.map(dish => (
                  <option key={dish.id} value={dish.id}>
                    {dish.name} - ${dish.price.toFixed(2)}
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity */}
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
               <div className="flex items-center gap-4">
                 <button 
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="font-bold text-lg w-8 text-center">{quantity}</span>
                  <button 
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100"
                  >
                    +
                  </button>
               </div>
            </div>

            {/* Summary */}
            {selectedDish && (
               <div className="bg-brand-light p-4 rounded-xl flex items-center gap-4">
                  <img src={selectedDish.image} alt={selectedDish.name} className="w-16 h-16 rounded-full object-cover" />
                  <div>
                    <p className="font-bold text-gray-900">{selectedDish.name}</p>
                    <p className="text-brand-green font-bold">${(selectedDish.price * quantity).toFixed(2)}</p>
                  </div>
               </div>
            )}

            {/* Delivery Details */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <h3 className="font-bold text-gray-900">Delivery Details</h3>
              <input 
                type="text" 
                placeholder="Full Name" 
                required
                className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
              <input 
                type="text" 
                placeholder="Address" 
                required
                className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none"
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
              />
              <input 
                type="tel" 
                placeholder="Phone Number" 
                required
                className="w-full p-3 bg-gray-50 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>

          </form>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-100">
          <Button type="submit" form="order-form" className="w-full py-3 text-lg shadow-xl shadow-brand-green/20">
            Confirm Order
          </Button>
        </div>

      </div>
    </div>
  );
};
