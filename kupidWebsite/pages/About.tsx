import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <>
      <Navbar />
      <main className="bg-kupid-dark min-h-screen">
        
        {/* HERO AREA */}
        <section className="pt-[140px] pb-20 text-center px-6">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl font-bold text-white mb-4">About Kupid Tech</h1>
            <p className="text-xl text-white/60">5+ years building enterprise technology</p>
          </motion.div>
        </section>

        {/* CONTENT SECTION */}
        <section className="py-20 px-6">
          <div className="max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-[40%_60%] gap-16 items-start">
            
            {/* LEFT (Image) */}
            <motion.div 
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6 }}
               className="w-full aspect-[3/4] bg-white/[0.02] border-2 border-dashed border-kupid-gold/30 rounded-2xl flex items-center justify-center shadow-[0_0_60px_rgba(212,175,55,0.1)]"
            >
              <span className="text-white/30 text-lg">About Photo</span>
            </motion.div>

            {/* RIGHT (Bio) */}
            <motion.div 
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl font-semibold text-white mb-6">We build Tech</h2>
              
              <p className="text-lg text-white/70 leading-relaxed mb-6">
                Kupid Technologies is an ISO 9001:2015 certified company focusing in various IT and allied products including Fintech, Software development services, GIS based solution and many more.
              </p>
              
              <p className="text-lg text-white/70 leading-relaxed mb-8">
                We are growing very fast since our inception. We have a great dream and vision of Rural Financial Inclusion and Digital Empowerment of the Rural Areas
              </p>

              {/* Credibility Badges */}
              <div className="flex flex-wrap gap-4">
                {['AI/ML Solution', 'GIS & Manpower staffing', 'Enterprise Software'].map((badge) => (
                  <span key={badge} className="bg-kupid-gold/10 border border-kupid-gold/30 text-kupid-gold text-xs font-medium px-4 py-2 rounded-md uppercase tracking-wide">
                    {badge}
                  </span>
                ))}
              </div>
            </motion.div>

          </div>
        </section>

      </main>
      <Footer />
    </>
  );
};

export default About;