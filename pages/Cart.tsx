
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartItem, User } from '../types';

interface CartProps {
  cart: CartItem[];
  removeFromCart: (id: string) => void;
  onCheckout: () => void;
  user: User | null;
}

const Cart: React.FC<CartProps> = ({ cart, removeFromCart, onCheckout, user }) => {
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);
  
  const handleCheckout = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setIsSuccess(true);
    setTimeout(() => {
      onCheckout();
      navigate('/catalogue');
    }, 3000);
  };

  if (isSuccess) {
    return (
      <div className="max-w-md mx-auto py-32 text-center px-4">
        <div className="w-24 h-24 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8 text-4xl animate-bounce">
          ✓
        </div>
        <h2 className="text-3xl font-kids font-bold text-slate-900 mb-4">Box Confirmed!</h2>
        <p className="text-slate-500 mb-8 leading-relaxed">
          Your monthly storybox is being packed with love and will reach you within 2 working days.
        </p>
        <Link to="/catalogue" className="inline-block bg-sky-500 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-sky-100 hover:bg-sky-600 transition-all">
          Back to Catalogue
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="text-8xl mb-8 grayscale opacity-50">📦</div>
        <h2 className="text-3xl font-kids font-bold text-slate-800">Your Monthly Box is Empty</h2>
        <p className="text-slate-500 mt-4 mb-10 max-w-sm mx-auto">Pick some magical stories to fill your box for this month!</p>
        <Link to="/catalogue" className="bg-sky-500 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-sky-100">
          Pick Books
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-kids font-bold text-slate-900 mb-10">Monthly StoryBox</h1>
      
      <div className="lg:grid lg:grid-cols-3 lg:gap-12 items-start">
        <div className="lg:col-span-2 space-y-6">
          {cart.map(item => (
            <div key={item.book.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex gap-6 relative group">
              <div className="w-24 h-32 flex-shrink-0 bg-slate-50 rounded-lg overflow-hidden">
                <img src={item.book.imageUrls[0]} className="w-full h-full object-cover" alt={item.book.title} />
              </div>
              <div className="flex-grow py-1">
                <div className="flex justify-between">
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{item.book.title}</h3>
                  <button 
                    onClick={() => removeFromCart(item.book.id)}
                    className="text-slate-300 hover:text-rose-500 transition-colors p-1"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <p className="text-slate-500 text-sm mb-4">{item.book.author}</p>
                <div className="flex items-center gap-8">
                  <div>
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-1">Status</span>
                    <span className="font-bold text-emerald-500 uppercase text-xs">Included in Plan</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 lg:mt-0">
          <div className="bg-slate-900 text-white p-8 rounded-3xl sticky top-24 shadow-2xl">
            <h3 className="text-2xl font-kids font-bold mb-8">Box Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-slate-400 font-medium">
                <span>Books Added</span>
                <span className="text-white">{cart.length}</span>
              </div>
              <div className="flex justify-between text-slate-400 font-medium pb-4 border-b border-slate-800">
                <span>Shipping Fee</span>
                <span className="text-emerald-400 font-bold">FREE</span>
              </div>
              <div className="flex justify-between text-xl font-bold pt-4">
                <span>Monthly Bill</span>
                <span className="text-sky-400">₹0.00</span>
              </div>
              <p className="text-[10px] text-slate-500 italic uppercase tracking-wider">Covered by your annual membership</p>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full bg-sky-500 hover:bg-sky-400 text-white py-4 rounded-xl font-bold transition-all shadow-lg shadow-sky-900/40"
            >
              Confirm Monthly Box
            </button>
            <p className="text-center text-slate-500 text-xs mt-6 px-4">
              Our delivery partner will collect your previous box while delivering this one.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
