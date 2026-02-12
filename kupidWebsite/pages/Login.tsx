import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../components/Input';
import { motion } from 'framer-motion';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (email === 'demo@kupid.com' && password === 'password') {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('user', JSON.stringify({ 
          name: 'Demo User', 
          email: 'demo@kupid.com',
          role: 'Enterprise Administrator'
        }));
        navigate('/dashboard');
      } else {
        setError('Invalid credentials. Try: demo@kupid.com / password');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2">
      
      {/* LEFT COLUMN */}
      <div className="hidden lg:flex relative bg-gradient-to-br from-[#0a0a12] to-[#050508] flex-col items-center justify-center p-12">
        {/* Pattern Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
        
        {/* Portrait Placeholder */}
        <motion.div 
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8 }}
           className="w-[350px] h-[450px] bg-white/[0.02] border-2 border-dashed border-kupid-gold/30 rounded-2xl flex items-center justify-center shadow-[0_0_80px_rgba(212,175,55,0.15)] relative z-10"
        >
          <span className="text-white/30 font-medium">Portrait Photo</span>
        </motion.div>

        <div className="mt-8 text-center relative z-10">
          <h3 className="text-2xl font-bold">
            <span className="text-kupid-gold">Kupid</span> <span className="text-white">Technology</span>
          </h3>
          <p className="text-white/50 text-sm mt-2">Tech for everyone</p>
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="bg-[#050508] flex items-center justify-center p-8 lg:p-12">
        <div className="w-full max-w-[400px]">
          <Link to="/" className="lg:hidden block text-center mb-8">
             <span className="text-kupid-gold font-bold text-xl">Kupid</span>
          </Link>
          
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-white/60 text-base mb-8">Sign in to continue your journey with Kupid</p>
          
          {/* Helper text for demo */}
          <div className="mb-6 p-4 bg-kupid-gold/10 border border-kupid-gold/30 rounded-lg text-sm text-kupid-gold/80">
            <p className="font-semibold mb-1">Demo Credentials:</p>
            <p>Email: demo@kupid.com</p>
            <p>Password: password</p>
          </div>

          <form onSubmit={handleLogin}>
            <Input 
              label="Email" 
              type="email" 
              placeholder="name@company.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input 
              label="Password" 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            
            {error && (
              <p className="text-red-400 text-sm mb-4">{error}</p>
            )}

            <div className="text-right mb-6">
              <a href="#" className="text-kupid-gold text-sm hover:underline">Forgot password?</a>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className={`w-full bg-kupid-gold text-kupid-dark font-semibold py-3.5 rounded-lg text-base hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all duration-300 mb-6 flex items-center justify-center ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 text-kupid-dark" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-[#050508] px-2 text-white/40">or</span>
            </div>
          </div>

          <button type="button" className="w-full bg-transparent border border-white/20 text-white font-medium py-3.5 rounded-lg hover:bg-white/5 transition-colors duration-300 mb-8">
            Continue with Google
          </button>

          <p className="text-center text-sm text-white/60">
            Don't have an account? <Link to="/register" className="text-kupid-gold hover:underline">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;