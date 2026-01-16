
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Book } from '../types';
import { CATEGORIES, AGE_GROUPS } from '../constants';

interface CatalogueProps {
  books: Book[];
}

const Catalogue: React.FC<CatalogueProps> = ({ books }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAge, setSelectedAge] = useState('All');

  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      const matchesSearch = book.title.toLowerCase().includes(search.toLowerCase()) || 
                            book.author.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
      const matchesAge = selectedAge === 'All' || book.ageGroup === selectedAge;
      return matchesSearch && matchesCategory && matchesAge;
    });
  }, [books, search, selectedCategory, selectedAge]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div>
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filters
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-2">Category</label>
                  <select 
                    value={selectedCategory} 
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  >
                    <option value="All">All Categories</option>
                    {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-2">Age Group</label>
                  <select 
                    value={selectedAge} 
                    onChange={(e) => setSelectedAge(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  >
                    <option value="All">All Ages</option>
                    {AGE_GROUPS.map(age => <option key={age} value={age}>{age}</option>)}
                  </select>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => {setSearch(''); setSelectedCategory('All'); setSelectedAge('All');}}
              className="w-full text-sm font-medium text-slate-500 hover:text-sky-600 text-center transition-colors"
            >
              Reset Filters
            </button>
          </div>
        </aside>

        {/* Main Grid */}
        <div className="flex-grow">
          <div className="mb-8 flex flex-col sm:flex-row gap-4 justify-between items-center">
            <h2 className="text-3xl font-kids font-bold text-slate-900">Catalogue</h2>
            <div className="relative w-full sm:w-80">
              <input 
                type="text" 
                placeholder="Search by title or author..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 pl-10 text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none shadow-sm"
              />
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredBooks.map(book => (
                <Link key={book.id} to={`/book/${book.id}`} className="group h-full">
                  <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-slate-100 flex flex-col h-full">
                    <div className="aspect-[3/4] overflow-hidden">
                      <img src={book.imageUrls[0]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={book.title} />
                    </div>
                    <div className="p-4 flex flex-col flex-grow">
                      <h3 className="font-bold text-slate-900 group-hover:text-sky-600 transition-colors truncate">{book.title}</h3>
                      <p className="text-slate-500 text-xs mb-3">{book.author}</p>
                      <div className="mt-auto pt-3 border-t border-slate-50 flex items-center justify-between">
                        <span className="font-bold text-slate-900 text-sm">₹0 <span className="text-[10px] text-slate-400 font-normal">Included</span></span>
                        <span className="text-[10px] bg-sky-50 text-sky-600 font-bold px-2 py-0.5 rounded">{book.ageGroup}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-32 bg-white rounded-3xl border border-dashed border-slate-300">
              <div className="text-6xl mb-6">🔍</div>
              <h3 className="text-xl font-kids font-bold text-slate-800">No books found</h3>
              <p className="text-slate-500 mt-2">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Catalogue;
