
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { Book, User, CartItem, Order, SubscriptionPlan } from './types';
import { INITIAL_BOOKS } from './constants';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Catalogue from './pages/Catalogue';
import Cart from './pages/Cart';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import Login from './pages/Login';
import BookDetail from './pages/BookDetail';

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem('storylease_books');
    return saved ? JSON.parse(saved) : INITIAL_BOOKS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('storylease_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    localStorage.setItem('storylease_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('storylease_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('storylease_user');
    }
  }, [currentUser]);

  const addToCart = (book: Book, weeks: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.book.id === book.id);
      if (existing) {
        return prev.map(item => 
          item.book.id === book.id 
          ? { ...item, weeks: item.weeks + weeks } 
          : item
        );
      }
      return [...prev, { book, quantity: 1, weeks }];
    });
  };

  const removeFromCart = (bookId: string) => {
    setCart(prev => prev.filter(item => item.book.id !== bookId));
  };

  const clearCart = () => setCart([]);

  const updateBook = (updatedBook: Book) => {
    setBooks(prev => prev.map(b => b.id === updatedBook.id ? updatedBook : b));
  };

  const addBook = (newBook: Book) => {
    setBooks(prev => [...prev, newBook]);
  };

  const deleteBook = (id: string) => {
    setBooks(prev => prev.filter(b => b.id !== id));
  };

  const updatePlan = (planId: string) => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, activePlanId: planId });
    }
  };

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar 
          user={currentUser} 
          cartCount={cart.length} 
          onLogout={() => setCurrentUser(null)} 
        />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home books={books} user={currentUser} onSubscriptionSuccess={updatePlan} />} />
            <Route path="/catalogue" element={<Catalogue books={books} />} />
            <Route path="/book/:id" element={<BookDetail books={books} onAddToCart={addToCart} />} />
            <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} onCheckout={clearCart} user={currentUser} />} />
            <Route path="/login" element={<Login onLogin={setCurrentUser} />} />
            <Route path="/admin/login" element={<AdminLogin onLogin={setCurrentUser} />} />
            <Route 
              path="/admin" 
              element={
                currentUser?.role === 'admin' 
                ? <AdminDashboard books={books} onUpdate={updateBook} onAdd={addBook} onDelete={deleteBook} /> 
                : <div className="p-10 text-center">
                    <p className="text-rose-500 font-bold mb-4">Access Denied. Authorized Personnel Only.</p>
                    <Link to="/admin/login" className="bg-slate-900 text-white px-6 py-2 rounded-lg text-sm">Staff Login</Link>
                  </div>
              } 
            />
          </Routes>
        </main>
        <footer className="bg-slate-900 text-white py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
            <div>
              <h2 className="text-2xl font-kids font-bold text-sky-400">StoryLease</h2>
              <p className="text-slate-400 mt-2">Nurturing young minds, one book at a time.</p>
            </div>
            <div className="mt-4 md:mt-0 flex gap-6 text-slate-400">
              <Link to="/admin/login" className="hover:text-white transition-colors">Staff Portal</Link>
              <a href="#" className="hover:text-white transition-colors">About Us</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} StoryLease Inc. All rights reserved.
          </div>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
