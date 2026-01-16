
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Book } from '../types';
import { getRecommendedBookIds } from '../services/geminiService';

interface BookDetailProps {
  books: Book[];
  onAddToCart: (book: Book, weeks: number) => void;
}

const BookDetail: React.FC<BookDetailProps> = ({ books, onAddToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = books.find(b => b.id === id);
  const [added, setAdded] = useState(false);
  
  // Image gallery state
  const [activeImage, setActiveImage] = useState(0);

  // AI Recommendation states
  const [recommendations, setRecommendations] = useState<Book[]>([]);
  const [recReason, setRecReason] = useState('');
  const [loadingRecs, setLoadingRecs] = useState(false);

  useEffect(() => {
    if (book) {
      setLoadingRecs(true);
      setActiveImage(0); // Reset to first image on book change
      getRecommendedBookIds(book, books).then(result => {
        const recommendedBooks = books.filter(b => result.ids.includes(b.id));
        setRecommendations(recommendedBooks);
        setRecReason(result.reason);
        setLoadingRecs(false);
      });
    }
    window.scrollTo(0, 0);
  }, [id, books]);

  if (!book) {
    return <div className="p-20 text-center">Book not found. <Link to="/catalogue" className="text-sky-500 underline">Back to Catalogue</Link></div>;
  }

  const handleAdd = () => {
    onAddToCart(book, 4); // Standard month rental
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/catalogue" className="inline-flex items-center text-slate-500 hover:text-sky-600 mb-8 font-medium transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Catalogue
      </Link>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 lg:grid lg:grid-cols-2 gap-0">
        <div className="bg-slate-50 p-8 flex flex-col gap-6">
          <div className="aspect-[3/4] flex items-center justify-center relative bg-white rounded-2xl overflow-hidden shadow-inner border border-slate-100">
            <img 
              src={book.imageUrls[activeImage]} 
              alt={book.title} 
              className="max-h-full max-w-full object-contain transform hover:scale-105 transition-transform duration-500"
            />
          </div>
          
          {book.imageUrls.length > 1 && (
            <div className="flex gap-4 justify-center overflow-x-auto py-2">
              {book.imageUrls.map((url, index) => (
                <button 
                  key={index} 
                  onClick={() => setActiveImage(index)}
                  className={`w-16 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                    activeImage === index ? 'border-sky-500 scale-110 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={url} className="w-full h-full object-cover" alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        
        <div className="p-8 lg:p-16 flex flex-col h-full">
          <div className="mb-4">
            <span className="inline-block px-3 py-1 bg-sky-50 text-sky-600 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              {book.category}
            </span>
            <h1 className="text-4xl font-kids font-bold text-slate-900 mb-2 leading-tight">{book.title}</h1>
            <p className="text-xl text-slate-500 font-medium">By {book.author}</p>
          </div>

          <div className="flex items-center gap-6 my-8 p-4 bg-slate-50 rounded-2xl border border-slate-100 overflow-x-auto">
            <div className="flex-shrink-0">
              <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mb-1">Status</p>
              <p className="text-xl font-bold text-emerald-600">Included in Plan</p>
            </div>
            <div className="h-10 w-px bg-slate-200 flex-shrink-0"></div>
            <div className="flex-shrink-0">
              <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mb-1">Age Group</p>
              <p className="text-lg font-bold text-slate-800">{book.ageGroup}</p>
            </div>
            <div className="h-10 w-px bg-slate-200 flex-shrink-0"></div>
            <div className="flex-shrink-0">
              <p className="text-xs text-slate-400 uppercase font-bold tracking-widest mb-1">Sanitization</p>
              <p className="text-lg font-bold text-sky-500 flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                UV Cleaned
              </p>
            </div>
          </div>

          <div className="mb-10">
            <h3 className="font-bold text-slate-900 mb-3 text-lg">Story Summary</h3>
            <p className="text-slate-600 leading-relaxed text-lg">
              {book.description}
            </p>
          </div>

          <div className="mt-auto space-y-6">
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-100 flex items-start gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-amber-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-amber-800 font-medium">This book will count as 1 slot in your active monthly reading plan.</p>
            </div>

            <button 
              disabled={book.stock === 0}
              onClick={handleAdd}
              className={`w-full py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-lg ${
                book.stock === 0 
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' 
                : added 
                ? 'bg-emerald-500 text-white'
                : 'bg-sky-500 hover:bg-sky-600 text-white shadow-sky-200 hover:-translate-y-1'
              }`}
            >
              {book.stock === 0 ? (
                'Currently Rented Out'
              ) : added ? (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                  Added to Box
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Add to My Monthly Box
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* AI Recommendations Section */}
      <div className="mt-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-kids font-bold text-slate-900 flex items-center gap-3">
              <span className="text-sky-500">✨</span> You Might Also Love
            </h2>
            {recReason && (
              <p className="text-slate-500 mt-2 font-medium italic">"{recReason}"</p>
            )}
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-sky-50 text-sky-600 rounded-full text-xs font-bold uppercase tracking-widest border border-sky-100">
            AI Personalized Picks
          </div>
        </div>

        {loadingRecs ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-pulse">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="bg-slate-100 rounded-2xl aspect-[3/4]"></div>
            ))}
          </div>
        ) : recommendations.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {recommendations.map(rec => (
              <Link key={rec.id} to={`/book/${rec.id}`} className="group">
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-slate-100 h-full flex flex-col">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img src={rec.imageUrls[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={rec.title} />
                  </div>
                  <div className="p-4 flex flex-col flex-grow">
                    <h4 className="font-bold text-slate-900 group-hover:text-sky-600 transition-colors line-clamp-1">{rec.title}</h4>
                    <p className="text-xs text-slate-500 mb-2">{rec.author}</p>
                    <div className="mt-auto pt-2 border-t border-slate-50 flex justify-between items-center">
                      <span className="text-sm font-bold text-slate-900">₹0 <span className="text-[10px] text-slate-400 font-normal">Included</span></span>
                      <span className="text-[10px] bg-slate-50 text-slate-400 px-1.5 py-0.5 rounded font-bold uppercase">{rec.ageGroup}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-slate-50 rounded-3xl border border-dashed border-slate-200 text-slate-400">
            Explore more magic in our catalogue!
          </div>
        )}
      </div>
    </div>
  );
};

export default BookDetail;
