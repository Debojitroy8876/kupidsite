import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Input from '../components/Input';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <>
      <Navbar />
      <main className="bg-kupid-dark min-h-screen flex flex-col items-center justify-center pt-[160px] pb-[160px] px-6">
        
        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.6 }}
           className="w-full max-w-[500px] text-center"
        >
          <h1 className="text-4xl md:text-[2.5rem] font-semibold text-white mb-4">Get in Touch</h1>
          <p className="text-base text-white/60 mb-10">Have a question? Want to collaborate? Drop me a message.</p>

          <form onSubmit={(e) => e.preventDefault()} className="text-left">
            <Input label="Name" type="text" placeholder="Your Name" />
            <Input label="Email" type="email" placeholder="email@example.com" />
            
            <div className="mb-6 w-full">
              <label className="block text-sm text-white/80 mb-2">Message</label>
              <textarea 
                className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3.5 text-white text-base focus:outline-none focus:border-kupid-gold focus:ring-4 focus:ring-kupid-gold/20 transition-all duration-300 min-h-[150px] resize-y"
                placeholder="How can we help you?"
              ></textarea>
            </div>

            <button className="w-full bg-kupid-gold text-kupid-dark font-semibold py-3.5 rounded-lg text-base hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all duration-300 mb-8">
              Send Message
            </button>
          </form>

          <p className="text-sm text-white/50">
            Or email directly: <a href="mailto:support@kupidtech.com" className="text-kupid-gold hover:underline">support@kupidtech.com</a>
          </p>
        </motion.div>

      </main>
      <Footer />
    </>
  );
};

export default Contact;