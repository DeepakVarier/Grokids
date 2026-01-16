
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Book, FAQ, User, SubscriptionPlan, ChildDetails } from '../types';
import { SUBSCRIPTION_PLANS, FAQS } from '../constants';
import { initiateCashfreePayment } from '../services/paymentService';
import FranchiseCarousel from '../components/FranchiseCarousel';

interface HomeProps {
  books: Book[];
  user: User | null;
  onSubscriptionSuccess: (planId: string) => void;
}

const FAQItem: React.FC<{ faq: FAQ }> = ({ faq }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left focus:outline-none group"
      >
        <span className="text-lg font-bold text-slate-800 group-hover:text-sky-600 transition-colors">{faq.question}</span>
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && <p className="mt-3 text-slate-600 leading-relaxed">{faq.answer}</p>}
    </div>
  );
};

const Home: React.FC<HomeProps> = ({ books, user, onSubscriptionSuccess }) => {
  const navigate = useNavigate();
  const featured = books.slice(0, 4);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Selection Flow States
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  const [showDetailsForm, setShowDetailsForm] = useState(false);
  const [childDetails, setChildDetails] = useState<ChildDetails>({
    name: '',
    age: '',
    address: '',
    preferences: ''
  });

  const handlePlanSelection = (plan: SubscriptionPlan) => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (user.activePlanId === plan.id) {
      alert("You are already on this plan!");
      return;
    }

    setSelectedPlan(plan);
    setShowDetailsForm(true);
  };

  const handlePaymentStart = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan || !user) return;

    setIsProcessing(true);
    const success = await initiateCashfreePayment(selectedPlan, user);
    setIsProcessing(false);

    if (success) {
      onSubscriptionSuccess(selectedPlan.id);
      setShowDetailsForm(false);
      setSelectedPlan(null);
      alert(`Successfully subscribed to ${selectedPlan.name} plan! Happy reading.`);
    }
  };

  return (
    <div className="flex flex-col gap-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-sky-50 pt-16 pb-20 lg:pt-24 lg:pb-32">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-sky-100/50 -skew-x-12 transform translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-700 text-sm font-bold tracking-wide uppercase mb-6">
                Now in India 🇮🇳
              </span>
              <h1 className="text-5xl lg:text-7xl font-kids font-bold text-slate-900 leading-[1.1] mb-6">
                Fresh stories every month for <span className="text-sky-500">Curious Minds.</span>
              </h1>
              <p className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
                Rent children's books starting from just ₹1000/year. Unlimited imagination delivered right to your doorstep.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="#pricing" 
                  className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-xl text-lg font-bold shadow-lg shadow-sky-200 transition-all hover:scale-105"
                >
                  View Plans
                </a>
                <Link 
                  to="/catalogue" 
                  className="bg-white hover:bg-slate-50 text-slate-900 px-8 py-4 rounded-xl text-lg font-bold border border-slate-200 transition-all"
                >
                  Browse Books
                </Link>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="relative z-10 grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <img src="https://picsum.photos/seed/kids1/400/500" className="rounded-2xl shadow-2xl" alt="Reading kid" />
                  <div className="bg-white p-6 rounded-2xl shadow-xl border border-sky-100">
                    <p className="text-sky-500 font-bold text-2xl">500+</p>
                    <p className="text-slate-500 text-sm">Best Selling Titles</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-amber-400 p-8 rounded-2xl shadow-xl text-white">
                    <p className="font-kids text-3xl font-bold">Swap Monthly</p>
                    <p className="mt-2 opacity-90 text-sm">Hassle-free pickups.</p>
                  </div>
                  <img src="https://picsum.photos/seed/kids2/400/500" className="rounded-2xl shadow-2xl" alt="Reading kid" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Franchise Carousel */}
      <FranchiseCarousel />

      {/* Subscription Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-kids font-bold text-slate-900 mb-4">Choose Your Reading Plan</h2>
          <p className="text-lg text-slate-500">Pick a membership that fits your child's appetite for stories. All plans are billed annually.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const isActive = user?.activePlanId === plan.id;
            return (
              <div 
                key={plan.id} 
                className={`relative bg-white p-8 rounded-3xl border transition-all duration-500 ${plan.id === 'plan_standard' ? 'border-sky-500 ring-4 ring-sky-50 shadow-2xl scale-105 z-10' : 'border-slate-100 shadow-lg'} flex flex-col`}
              >
                {plan.id === 'plan_standard' && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-sky-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                    Most Popular
                  </div>
                )}
                {isActive && (
                  <div className="absolute top-4 right-4 bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-200 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                    Active Plan
                  </div>
                )}
                <h3 className="text-2xl font-kids font-bold text-slate-900 mb-2">{plan.name}</h3>
                <p className="text-slate-500 text-sm mb-6">{plan.booksPerMonth} Books per swap</p>
                <div className="mb-8">
                  <span className="text-5xl font-bold text-slate-900">₹{plan.pricePerYear}</span>
                  <span className="text-slate-400 font-medium">/year</span>
                </div>
                <ul className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-600 text-sm font-medium">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button 
                  disabled={isActive || isProcessing}
                  onClick={() => handlePlanSelection(plan)}
                  className={`w-full py-4 rounded-xl font-bold text-center transition-all ${
                    isActive 
                    ? 'bg-emerald-50 text-emerald-600 cursor-default' 
                    : plan.id === 'plan_standard' 
                    ? 'bg-sky-500 text-white hover:bg-sky-600 shadow-lg shadow-sky-100' 
                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  {isActive ? 'Current Plan' : isProcessing ? 'Processing...' : 'Get Started'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Child Details Modal */}
      {showDetailsForm && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]">
            <div className="md:w-1/3 bg-sky-500 p-8 text-white flex flex-col justify-between overflow-hidden relative">
              <div className="relative z-10">
                <span className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2 block">Step 1 of 2</span>
                <h3 className="text-3xl font-kids font-bold mb-4">Tell us about your little reader!</h3>
                <p className="text-sky-100 text-sm leading-relaxed">We use these details to hand-pick stories that spark joy and curiosity.</p>
              </div>
              <div className="mt-8 bg-sky-400/30 p-4 rounded-2xl border border-sky-400/50 text-xs text-sky-50 relative z-10">
                <p className="font-bold mb-2">Plan Summary:</p>
                <p className="flex justify-between"><span>{selectedPlan?.name} Plan</span> <span className="font-mono">₹{selectedPlan?.pricePerYear}</span></p>
                <p className="flex justify-between opacity-70"><span>Annual Duration</span> <span>12 Mo</span></p>
              </div>
              {/* Decorative shapes */}
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-sky-400 rounded-full blur-3xl opacity-50"></div>
            </div>
            
            <div className="flex-1 p-8 md:p-12 overflow-y-auto">
              <div className="flex justify-between items-center mb-8">
                <h4 className="text-xl font-bold text-slate-800">Reading Profile</h4>
                <button onClick={() => setShowDetailsForm(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
              </div>

              <form onSubmit={handlePaymentStart} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest">Child's Name</label>
                    <input 
                      required
                      type="text"
                      placeholder="e.g., Aarav"
                      value={childDetails.name}
                      onChange={e => setChildDetails({...childDetails, name: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-all placeholder:text-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest">Child's Age</label>
                    <input 
                      required
                      type="text"
                      placeholder="e.g., 5 years"
                      value={childDetails.age}
                      onChange={e => setChildDetails({...childDetails, age: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-all placeholder:text-slate-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest">Delivery Address</label>
                  <textarea 
                    required
                    rows={2}
                    placeholder="Full residential address for monthly book drops..."
                    value={childDetails.address}
                    onChange={e => setChildDetails({...childDetails, address: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-all placeholder:text-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-widest">What do they love?</label>
                  <textarea 
                    required
                    rows={3}
                    placeholder="E.g., Dinosaurs, Space, Fairy tales, Animals. What topics get them excited?"
                    value={childDetails.preferences}
                    onChange={e => setChildDetails({...childDetails, preferences: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-all placeholder:text-slate-300"
                  />
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-3"
                  >
                    {isProcessing ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Redirecting to Cashfree...
                      </>
                    ) : (
                      'Make Payment & Subscribe'
                    )}
                  </button>
                  <p className="text-center text-[10px] text-slate-400 mt-4 uppercase tracking-widest font-bold">
                    SECURE 256-BIT SSL ENCRYPTED PAYMENT
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-4xl font-kids font-bold text-slate-900">Discover Stories</h2>
            <p className="text-slate-500 mt-2">Included in all membership plans</p>
          </div>
          <Link to="/catalogue" className="text-sky-600 font-bold hover:underline">View Full Catalogue &rarr;</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featured.map(book => (
            <Link key={book.id} to={`/book/${book.id}`} className="group">
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col h-full">
                <div className="aspect-[3/4] overflow-hidden relative">
                  <img src={book.imageUrls[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={book.title} />
                  <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-bold text-slate-700 shadow-sm uppercase tracking-wider">
                    {book.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-bold text-lg text-slate-900 line-clamp-1 group-hover:text-sky-600 transition-colors">{book.title}</h3>
                  <p className="text-slate-500 text-sm mb-4">{book.author}</p>
                  <div className="mt-auto flex items-center justify-between border-t border-slate-50 pt-4">
                    <span className="text-sky-500 font-bold text-sm bg-sky-50 px-3 py-1 rounded-full">{book.ageGroup}</span>
                    <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded">Available</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-slate-50 py-24 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-kids font-bold text-slate-900 mb-4">Questions? We have answers.</h2>
            <p className="text-slate-500">Everything a parent needs to know about StoryLease.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
            {FAQS.map((faq, i) => (
              <FAQItem key={i} faq={faq} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-slate-600 mb-6">Still have more questions?</p>
            <a href="mailto:support@storylease.in" className="inline-flex items-center gap-2 font-bold text-sky-600 hover:text-sky-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              Contact Support Team
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-kids font-bold mb-4">Why Parents Love Us</h2>
            <p className="text-slate-400">Making reading accessible, eco-friendly, and exciting for every family in India.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Eco-Friendly', desc: 'Reduce waste by sharing books within our conscious community.', icon: '🌱' },
              { title: 'Massive Savings', desc: 'Read ₹10,000 worth of books for just ₹1,000 annually.', icon: '💰' },
              { title: '100% Sanitized', icon: '✨', desc: 'Medical-grade UV-C sanitization for every single book.' }
            ].map((item, idx) => (
              <div key={idx} className="text-center p-8 bg-slate-800 rounded-3xl border border-slate-700 hover:border-sky-500 transition-colors">
                <div className="text-5xl mb-6">{item.icon}</div>
                <h3 className="text-2xl font-kids font-bold mb-4">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
