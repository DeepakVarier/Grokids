
import { SubscriptionPlan, User } from "../types";

// In a real app, these would come from your backend after calling Cashfree Order API
const mockOrderToken = "session_mock_1234567890";

export const initiateCashfreePayment = async (plan: SubscriptionPlan, user: User): Promise<boolean> => {
  return new Promise((resolve) => {
    console.log(`Initiating Cashfree payment for ${plan.name} at ₹${plan.pricePerYear}`);
    
    // Simulate the Cashfree checkout flow
    // In reality, you'd do:
    // const cashfree = window.Cashfree({ mode: "sandbox" });
    // cashfree.checkout({ paymentSessionId: "..." });

    // Mocking the visual overlay/flow
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4';
    overlay.innerHTML = `
      <div class="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <div class="bg-sky-600 p-6 text-white flex justify-between items-center">
          <div class="flex items-center gap-2">
            <div class="bg-white/20 p-2 rounded-lg">
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.11 0-1.99.89-1.99 1.99L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/></svg>
            </div>
            <span class="font-bold text-lg">Cashfree Checkout</span>
          </div>
          <button id="cf-close" class="hover:bg-white/10 p-1 rounded-full">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        <div class="p-8">
          <div class="flex justify-between items-start mb-8">
            <div>
              <p class="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Paying For</p>
              <h4 class="text-xl font-bold text-slate-800">${plan.name} Annual Plan</h4>
            </div>
            <div class="text-right">
              <p class="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Amount Due</p>
              <p class="text-2xl font-black text-slate-900">₹${plan.pricePerYear}</p>
            </div>
          </div>
          
          <div class="space-y-4">
            <button id="cf-success" class="w-full flex items-center justify-between p-4 border border-slate-200 rounded-2xl hover:border-sky-500 hover:bg-sky-50 transition-all group">
              <div class="flex items-center gap-4">
                <div class="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 group-hover:bg-sky-100 group-hover:text-sky-600">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                </div>
                <div class="text-left">
                  <p class="font-bold text-slate-800">UPI (Google Pay, PhonePe, Paytm)</p>
                  <p class="text-xs text-slate-500">Pay using your preferred UPI app</p>
                </div>
              </div>
              <svg class="w-5 h-5 text-slate-300 group-hover:text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
            </button>
            
            <button class="w-full flex items-center justify-between p-4 border border-slate-200 rounded-2xl opacity-50 cursor-not-allowed">
              <div class="flex items-center gap-4">
                <div class="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
                </div>
                <div class="text-left">
                  <p class="font-bold text-slate-800">Cards (Debit/Credit)</p>
                  <p class="text-xs text-slate-500">Secure card payments via Cashfree</p>
                </div>
              </div>
            </button>
          </div>
          
          <div class="mt-10 flex items-center justify-center gap-2">
            <svg class="w-4 h-4 text-slate-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"></path></svg>
            <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">PCI-DSS Compliant Secure Payment</span>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(overlay);

    const closeBtn = document.getElementById('cf-close');
    const successBtn = document.getElementById('cf-success');

    const cleanup = () => {
      document.body.removeChild(overlay);
    };

    closeBtn?.addEventListener('click', () => {
      cleanup();
      resolve(false);
    });

    successBtn?.addEventListener('click', () => {
      // Simulate processing time
      successBtn.innerHTML = `
        <div class="flex items-center justify-center w-full py-2">
          <svg class="animate-spin h-5 w-5 text-sky-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span class="ml-3 font-bold text-sky-600 uppercase tracking-widest text-sm">Processing...</span>
        </div>
      `;
      
      setTimeout(() => {
        cleanup();
        resolve(true);
      }, 1500);
    });
  });
};
