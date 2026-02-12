import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Footer: React.FC = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  if (isAuthPage) return null;

  return (
    <footer className="bg-[#050505] border-t border-white/10 py-12">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        
        {/* LEFT: Logo */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <Link to="/" className="flex items-center gap-3 group">
             <span className="text-kupid-gold font-bold text-lg">Kupid</span>
             <span className="text-white font-normal text-lg">Technology</span>
          </Link>
        </div>

        {/* CENTER: Links */}
        <div className="flex flex-wrap justify-center gap-6">
          {['Product', 'About', 'Contact', 'Privacy', 'Terms'].map((item) => (
             <Link 
               key={item} 
               to={item === 'Contact' ? '/contact' : item === 'About' ? '/about' : '/'}
               className="text-white/60 text-sm hover:text-white transition-colors duration-300"
             >
               {item}
             </Link>
          ))}
        </div>

        {/* RIGHT: Copyright */}
        <div className="text-right md:text-right text-white/40 text-sm">
          © 2026 Kupid Technologies Pvt. Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;