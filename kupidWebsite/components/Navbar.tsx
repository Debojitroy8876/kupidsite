import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check auth state on mount and update
  // Note: For a real app, use Context. For this demo, simple check is okay but might need force update on route change if only relying on localStorage.
  // We can infer state update from useLocation changes roughly or just re-read.
  useEffect(() => {
    setIsAuthenticated(localStorage.getItem('isAuthenticated') === 'true');
  }, [location]);

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/dashboard';

  // If on dashboard, usually dashboard has its own side nav, so we might hide the main navbar.
  if (isAuthPage) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[72px] bg-[#050508]/80 backdrop-blur-xl border-b border-kupid-gold-subtle/10 flex items-center justify-center">
      <div className="w-full max-w-[1200px] px-6 flex items-center justify-between">
        
        {/* LEFT: Logo */}
        <Link to="/" className="group flex items-center no-underline">
          <img 
            src="https://picsum.photos/40/40?grayscale" // Placeholder for logo
            alt="Kupid Logo" 
            className="h-8 md:h-10 w-auto object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_20px_rgba(212,175,55,0.3)]"
          />
          <div className="ml-4 flex items-center gap-2">
             <span className="text-kupid-gold font-bold text-lg tracking-tight">Kupid</span>
             <span className="text-white font-normal text-lg tracking-tight">Technology</span>
          </div>
        </Link>

        {/* CENTER: Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { name: 'Product', path: '/' }, // Assuming single page scroll or section
            { name: 'About', path: '/about' },
            { name: 'Testimonials', path: '/' }, // Anchor link logic could be added
          ].map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className="text-white/80 text-sm font-medium hover:text-kupid-gold transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
          {isAuthenticated ? (
             <Link 
              to="/dashboard"
              className="text-white/80 text-sm font-medium hover:text-kupid-gold transition-colors duration-300"
            >
              Dashboard
            </Link>
          ) : (
             <Link 
              to="/login"
              className="text-white/80 text-sm font-medium hover:text-kupid-gold transition-colors duration-300"
            >
              Login
            </Link>
          )}
        </div>

        {/* RIGHT: CTA */}
        <div className="hidden md:block">
           {isAuthenticated ? (
             <Link 
               to="/dashboard"
               className="bg-kupid-gold text-kupid-dark px-6 py-3 rounded-lg text-sm font-semibold hover:brightness-110 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300"
             >
               Go to Dashboard
             </Link>
           ) : (
             <Link 
               to="/register"
               className="bg-kupid-gold text-kupid-dark px-6 py-3 rounded-lg text-sm font-semibold hover:brightness-110 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300"
             >
               Get Started
             </Link>
           )}
        </div>

        {/* Mobile Menu Button (Placeholder) */}
        <div className="md:hidden text-white">
          {/* Simple hamburger placeholder */}
          <button className="p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;