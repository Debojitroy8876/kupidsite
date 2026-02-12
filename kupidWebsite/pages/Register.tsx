import React from 'react';
import { Link } from 'react-router-dom';
import Input from '../components/Input';
import { motion } from 'framer-motion';

const Register: React.FC = () => {
  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2">
      
      {/* LEFT COLUMN (Identical to Login) */}
      <div className="hidden lg:flex relative bg-gradient-to-br from-[#0a0a12] to-[#050508] flex-col items-center justify-center p-12">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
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
      <div className="bg-[#050508] flex items-center justify-center p-8 lg:p-12 overflow-y-auto">
        <div className="w-full max-w-[400px]">
          <Link to="/" className="lg:hidden block text-center mb-8">
             <span className="text-kupid-gold font-bold text-xl">Kupid</span>
          </Link>
          
          <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
          <p className="text-white/60 text-base mb-8">Start your Kupid journey today</p>

          <form onSubmit={(e) => e.preventDefault()}>
            <Input label="Full Name" type="text" placeholder="John Doe" />
            <Input label="Email" type="email" placeholder="name@company.com" />
            <Input label="Password" type="password" placeholder="••••••••" />
            <Input label="Confirm Password" type="password" placeholder="••••••••" />
            
            <div className="flex items-start mb-6">
              <div className="flex items-center h-5">
                <input id="terms" type="checkbox" className="w-4 h-4 border border-white/20 rounded bg-white/5 text-kupid-gold focus:ring-kupid-gold/20" />
              </div>
              <label htmlFor="terms" className="ml-2 text-sm text-white/60">
                I agree to the <a href="#" className="text-kupid-gold hover:underline">Terms of Service</a> and <a href="#" className="text-kupid-gold hover:underline">Privacy Policy</a>
              </label>
            </div>

            <button className="w-full bg-kupid-gold text-kupid-dark font-semibold py-3.5 rounded-lg text-base hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all duration-300 mb-6">
              Create Account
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

          <button className="w-full bg-transparent border border-white/20 text-white font-medium py-3.5 rounded-lg hover:bg-white/5 transition-colors duration-300 mb-8">
            Continue with Google
          </button>

          <p className="text-center text-sm text-white/60">
            Already have an account? <Link to="/login" className="text-kupid-gold hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;