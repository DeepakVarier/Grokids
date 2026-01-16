
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User } from '../types';

interface NavbarProps {
  user: User | null;
  cartCount: number;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, cartCount, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center text-white font-kids text-2xl group-hover:bg-sky-600 transition-colors">S</div>
              <span className="text-2xl font-bold font-kids text-slate-800 tracking-tight">StoryLease</span>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link to="/catalogue" className="text-slate-600 hover:text-sky-600 font-medium transition-colors">Catalogue</Link>
              {user?.role === 'admin' && (
                <Link to="/admin" className="text-orange-600 hover:text-orange-700 font-semibold px-3 py-1 bg-orange-50 rounded-full border border-orange-100 transition-colors flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.111.444a1 1 0 01-.894 1.222H7.947a1 1 0 01-.894-1.222l.111-.444H5a2 2 0 01-2-2V5zm1.918 7H15.082L14.416 9.333a2 2 0 00-1.94-1.333H7.524a2 2 0 00-1.94 1.333L4.918 12z" clipRule="evenodd" />
                  </svg>
                  Admin Panel
                </Link>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/cart" className="relative p-2 text-slate-600 hover:text-sky-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-4">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-semibold text-slate-800">{user.name}</p>
                  <p className="text-xs text-slate-500 capitalize">{user.role}</p>
                </div>
                <button 
                  onClick={handleLogout}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link 
                  to="/login" 
                  className="text-slate-600 hover:text-sky-600 text-sm font-semibold"
                >
                  Login
                </Link>
                <Link 
                  to="/admin/login" 
                  className="bg-slate-900 text-white px-5 py-2 rounded-lg text-sm font-semibold shadow-lg shadow-slate-200 transition-all hover:bg-slate-800"
                >
                  Admin
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
