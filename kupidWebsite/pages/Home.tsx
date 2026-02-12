import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <>
      <Navbar />
      <main className="bg-kupid-dark overflow-hidden">
        
        {/* SECTION 2: HERO */}
        <section className="min-h-screen pt-[120px] pb-20 relative flex items-center justify-center">
          <div className="w-full max-w-[1200px] px-6 grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 items-center">
            
            {/* LEFT COLUMN */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="z-10"
            >
              {/* Badge */}
              <div className="inline-block mb-6 px-4 py-2 rounded-full border border-kupid-gold/50 bg-kupid-gold/10">
                <span className="text-xs font-medium tracking-widest text-kupid-gold uppercase">
                  AI-DRIVEN AgriTech LEADER
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl md:text-[4.5rem] font-bold tracking-tight leading-[1.1] mb-6 text-white">
                Smart Tech. <br />
                <span className="text-kupid-gold">AI</span> Real Revolution
              </h1>

              {/* Subheadline */}
              <p className="text-lg md:text-xl text-white/60 leading-relaxed max-w-[540px] mb-6">
                Empowering enterprises and governments with intelligent systems, aerial analytics, and real-time operational insights.
              </p>

              {/* Stats Row */}
              <p className="text-sm text-white/50 mb-8 font-medium">
                1,000+ Professionals <span className="text-kupid-gold mx-2">•</span> 5+ Years Innovation <span className="text-kupid-gold mx-2">•</span> Trusted by 5+ Clients
              </p>

              {/* Button Group */}
              <div className="flex flex-wrap gap-4">
                <button className="bg-kupid-gold text-kupid-dark font-semibold px-8 py-4 rounded-lg hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all duration-300">
                  Explore Product
                </button>
                <button className="bg-transparent border border-kupid-gold text-kupid-gold font-semibold px-8 py-4 rounded-lg hover:bg-kupid-gold/10 transition-all duration-300">
                  Join Us on X
                </button>
              </div>
            </motion.div>

            {/* RIGHT COLUMN (Floating Images) */}
            <div className="relative h-[600px] hidden lg:block perspective-1000">
              {/* Using absolute positioning relative to this container */}
              
              {/* Placeholder 1 */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="absolute top-0 right-0 w-[280px] h-[350px] rotate-3 z-30 bg-white/[0.02] border-2 border-dashed border-kupid-gold/30 rounded-xl flex items-center justify-center shadow-2xl hover:shadow-[0_0_60px_rgba(212,175,55,0.1)] transition-shadow duration-500"
              >
                <span className="text-white/30 text-sm">PHOTO 1</span>
              </motion.div>

              {/* Placeholder 2 */}
              <motion.div 
                 initial={{ opacity: 0, scale: 0.8 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: 0.3, duration: 0.8 }}
                className="absolute top-[40%] -right-8 w-[200px] h-[250px] -rotate-2 z-40 bg-white/[0.02] border-2 border-dashed border-kupid-gold/30 rounded-xl flex items-center justify-center shadow-2xl"
              >
                <span className="text-white/30 text-sm">PHOTO 2</span>
              </motion.div>

               {/* Placeholder 3 */}
               <motion.div 
                 initial={{ opacity: 0, scale: 0.8 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: 0.4, duration: 0.8 }}
                className="absolute top-[20%] left-10 w-[240px] h-[300px] -rotate-4 z-20 bg-white/[0.02] border-2 border-dashed border-kupid-gold/30 rounded-xl flex items-center justify-center shadow-2xl"
              >
                <span className="text-white/30 text-sm">PHOTO 3</span>
              </motion.div>

               {/* Placeholder 4 */}
               <motion.div 
                 initial={{ opacity: 0, scale: 0.8 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute bottom-0 left-[30%] w-[180px] h-[225px] rotate-6 z-50 bg-white/[0.02] border-2 border-dashed border-kupid-gold/30 rounded-xl flex items-center justify-center shadow-2xl"
              >
                <span className="text-white/30 text-sm">PHOTO 4</span>
              </motion.div>

              {/* Placeholder 5 */}
              <motion.div 
                 initial={{ opacity: 0, scale: 0.8 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: 0.6, duration: 0.8 }}
                className="absolute top-10 left-0 w-[160px] h-[200px] -rotate-3 z-10 bg-white/[0.02] border-2 border-dashed border-kupid-gold/30 rounded-xl flex items-center justify-center shadow-2xl"
              >
                <span className="text-white/30 text-sm">PHOTO 5</span>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 3: PRODUCT */}
        <section className="py-[120px] bg-[#050508]">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-[2.5rem] font-semibold text-white mb-4">Our Core Offerings</h2>
              <div className="w-[60px] h-[3px] bg-kupid-gold mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[900px] mx-auto">
              {[
                {
                  tag: "GEOSPATIAL • ANALYTICS",
                  title: "Advanced GIS Mapping Systems",
                  desc: "Transform location data into actionable insights with high-precision mapping, spatial analysis, and real-time visualization tools.",
                  meta: "Enterprise-ready • Scalable architecture"
                },
                {
                  tag: "FULL STACK • CLOUD",
                  title: "Scalable Web Platforms",
                  desc: "Design and deploy secure, high-performance web applications tailored for enterprises, governments, and growing businesses.",
                  meta: "Responsive • Secure • Cloud-native"
                },
                {
                  tag: "AGRITECH • PRECISION",
                  title: "Intelligent Smart Farming Solutions",
                  desc: "Optimize crop yield and reduce resource usage through AI-driven insights, sensor integration, and precision agriculture systems.",
                  meta: "Data-driven • Sustainable • Scalable"
                },
                {
                  tag: "AI • ML",
                  title: "Enterprise AI & ML Systems",
                  desc: "Build predictive, automated, and adaptive systems powered by advanced machine learning models for real-world impact.",
                  meta: "Predictive analytics • Automation-ready"
                },
                {
                  tag: "CONNECTED DEVICES • AUTOMATION",
                  title: "IoT Infrastructure Solutions",
                  desc: "Deploy smart sensor networks and connected ecosystems for real-time monitoring, automation, and operational efficiency.",
                  meta: "Real-time data • Secure connectivity"
                },
                {
                  tag: "AERIAL INTELLIGENCE • DRONES",
                  title: "Drone-as-a-Service Platform",
                  desc: "Deliver precision aerial monitoring, crop surveillance, and data analytics through scalable drone deployment models.",
                  meta: "On-demand deployment • High-precision imaging"
                },
                {
                  tag: "WORKFORCE • AUTOMATION",
                  title: "Smart HRMS Platform",
                  desc: "Streamline payroll, attendance, compliance, and workforce management through an integrated digital HR ecosystem",
                  meta: "Secure • Multi-organization • Cloud-enabled"
                },
                {
                  tag: "TALENT • DEPLOYMENT",
                  title: "Strategic Manpower & Staffing",
                  desc: "Manpower staffing, often referred to simply as staffing, involves the process of identifying, recruiting, and managing personnel to meet an organization's operational needs.",
                  meta: "Skilled resources • Flexible engagement"
                },
                {
                  tag: "INFRASTRUCTURE • CONNECTIVITY",
                  title: "Enterprise Networking Solutions",
                  desc: "Design and deploy secure, high-performance network infrastructure ensuring seamless connectivity, reliability, and scalability",
                  meta: "Secure architecture • High availability"
                }
              ].map((card, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -4 }}
                  className="bg-white/[0.03] border border-kupid-gold-subtle rounded-2xl p-8 hover:border-kupid-gold/40 hover:shadow-[0_0_40px_rgba(212,175,55,0.15)] transition-all duration-300"
                >
                  <div className="text-xs font-medium text-kupid-gold tracking-widest uppercase mb-3">{card.tag}</div>
                  <h3 className="text-2xl font-semibold text-white mb-3">{card.title}</h3>
                  <p className="text-white/60 leading-relaxed text-base mb-4">{card.desc}</p>
                  <div className="text-sm text-white/40 mb-4">{card.meta}</div>
                  <a href="#" className="inline-block text-kupid-gold font-medium hover:underline">Enroll Now →</a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: TESTIMONIALS */}
        <section className="py-[120px] bg-[#0a0a0a] overflow-hidden">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-[2.5rem] font-semibold text-white mb-4">What our Clients say</h2>
              <div className="w-[60px] h-[3px] bg-kupid-gold mx-auto"></div>
            </div>

            <div className="flex gap-6 overflow-x-auto pb-6 scroll-snap-x snap-mandatory no-scrollbar">
              {[
                {
                  quote: "Their HRMS platform streamlined our entire workforce management system and significantly reduced operational overhead.",
                  name: "Rohit Sharma",
                  title: "HR Director, Manufacturing Enterprise"
                },
                {
                  quote: "The Smart Farming and IoT integration provided real-time crop insights that improved yield and reduced resource wastage.",
                  name: "Ananya Das",
                  title: "Agriculture Program Manager"
                },
                {
                  quote: "Their Drone-as-a-Service model delivered accurate aerial data and transformed how we monitor large-scale agricultural projects.",
                  name: "Vikram Mehta",
                  title: "Project Head, Agri Infrastructure"
                },
                {
                  quote: "What impressed us most was their ability to build scalable AI solutions that seamlessly integrate with existing enterprise systems.",
                  name: "Priya Nair",
                  title: "CTO, Technology Solutions Firm"
                },
                {
                  quote: "From GIS mapping to intelligent analytics, their team consistently delivers secure, enterprise-grade digital solutions.",
                  name: "Arjun Rao",
                  title: "Operations Director, Government Initiative"
                }
              ].map((t, i) => (
                <div key={i} className="flex-shrink-0 w-[350px] bg-white/[0.03] border border-white/10 rounded-xl p-7 snap-start relative">
                  <div className="text-6xl text-kupid-gold/30 font-serif absolute top-4 left-4">“</div>
                  <p className="text-white/80 italic leading-relaxed text-base mt-8 mb-6 relative z-10">{t.quote}</p>
                  <div>
                    <div className="text-white font-semibold text-lg">{t.name}</div>
                    <div className="text-kupid-gold text-sm">{t.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: CLIENTS */}
        <section className="py-[120px] bg-[#050508] relative">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)] pointer-events-none"></div>
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-kupid-gold/10"></div>
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-kupid-gold/10"></div>
          
          <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-center">
            <div className="text-xs font-medium text-kupid-gold tracking-widest uppercase mb-4">TRUSTED BY</div>
            <h2 className="text-4xl md:text-[2.5rem] font-semibold text-white mb-4">Organizations That Partner With Us</h2>
            <p className="text-white/60 text-base max-w-[600px] mx-auto mb-16 leading-relaxed">
              Delivering enterprise-grade technology solutions to forward-thinking institutions and governments.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 max-w-[1100px] mx-auto items-center">
              {['SchoolNet India', 'NeoGeo', 'Amtron', 'NECTAR', 'TechCorp'].map((client, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.6 }}
                  whileHover={{ y: -4, opacity: 1, filter: "grayscale(0%)" }}
                  className="h-[120px] bg-white/[0.02] border border-kupid-gold-subtle rounded-xl flex items-center justify-center p-6 filter grayscale opacity-60 hover:border-kupid-gold/40 hover:shadow-[0_0_40px_rgba(212,175,55,0.15)] transition-all duration-300 group"
                >
                  <div className="w-full h-full bg-white/[0.03] border-2 border-dashed border-kupid-gold/30 rounded-lg flex items-center justify-center">
                     <span className="text-white/30 text-xs text-center">{client} LOGO</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: CTA */}
        <section className="py-[160px] bg-[#050505] relative text-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)] pointer-events-none"></div>
          
          <div className="max-w-[600px] mx-auto px-6 relative z-10">
            <h2 className="text-4xl font-semibold text-white mb-4">Ready to Transform Your Operations with Intelligent Technology?</h2>
            <p className="text-lg text-white/60 mb-8">
              Partner with us to deploy scalable AI, IoT, HRMS, and drone solutions built for enterprise and government impact.
            </p>
            <Link 
              to="/register"
              className="inline-block bg-kupid-gold text-kupid-dark text-lg font-semibold px-12 py-4 rounded-lg hover:shadow-[0_0_40px_rgba(212,175,55,0.5)] transition-all duration-300"
            >
              Get Started Today
            </Link>
            <p className="text-sm text-white/40 mt-4">Secure, scalable, and built for long-term operational excellence.</p>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
};

export default Home;