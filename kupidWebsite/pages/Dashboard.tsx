import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string, role: string } | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const products = [
    {
      id: 1,
      name: "Advanced GIS Mapping",
      status: "Active",
      usage: "78%",
      users: 12,
      lastActive: "2 mins ago",
      icon: "🌍"
    },
    {
      id: 2,
      name: "Smart HRMS Platform",
      status: "Active",
      usage: "45%",
      users: 156,
      lastActive: "1 hour ago",
      icon: "👥"
    },
    {
      id: 3,
      name: "IoT Infrastructure",
      status: "Maintenance",
      usage: "92%",
      users: 8,
      lastActive: "1 day ago",
      icon: "📡"
    },
    {
      id: 4,
      name: "Drone-as-a-Service",
      status: "Inactive",
      usage: "0%",
      users: 0,
      lastActive: "N/A",
      icon: "🚁"
    }
  ];

  return (
    <div className="min-h-screen bg-[#050508] flex">
      {/* SIDEBAR */}
      <aside className="w-[280px] bg-[#0a0a12] border-r border-white/5 flex flex-col fixed h-full z-20 hidden md:flex">
        <div className="p-8 border-b border-white/5">
           <Link to="/" className="flex items-center gap-2 group">
             <span className="text-kupid-gold font-bold text-xl tracking-tight">Kupid</span>
             <span className="text-white font-normal text-xl tracking-tight">Tech</span>
          </Link>
        </div>

        <nav className="flex-1 p-6 space-y-2">
          {['Overview', 'My Products', 'Analytics', 'Team', 'Settings'].map((item) => (
            <button
              key={item}
              onClick={() => setActiveTab(item.toLowerCase().replace(' ', ''))}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-3 ${
                activeTab === item.toLowerCase().replace(' ', '')
                  ? 'bg-kupid-gold/10 text-kupid-gold border border-kupid-gold/20' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className={`w-2 h-2 rounded-full ${activeTab === item.toLowerCase().replace(' ', '') ? 'bg-kupid-gold' : 'bg-white/20'}`}></div>
              {item}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-white/5">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-kupid-gold/20 flex items-center justify-center text-kupid-gold font-bold border border-kupid-gold/30">
              {user?.name.charAt(0) || 'U'}
            </div>
            <div>
              <div className="text-white font-medium text-sm">{user?.name || 'User'}</div>
              <div className="text-white/40 text-xs">{user?.role || 'Admin'}</div>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full text-white/40 hover:text-white text-xs flex items-center gap-2 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 md:ml-[280px] p-6 md:p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
            <p className="text-white/60">Welcome back, {user?.name.split(' ')[0]}</p>
          </div>
          <div className="flex gap-4">
             <button className="bg-white/[0.05] border border-white/10 text-white px-4 py-2 rounded-lg text-sm hover:bg-white/10 transition-colors">Documentation</button>
             <button className="bg-kupid-gold text-kupid-dark font-semibold px-4 py-2 rounded-lg text-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all">New Project</button>
          </div>
        </header>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Active Services", value: "3", sub: "1 Inactive" },
            { label: "Total Users", value: "1,248", sub: "+12% this month" },
            { label: "System Status", value: "98.9%", sub: "Operational", color: "text-green-400" },
            { label: "API Usage", value: "45k", sub: "Requests / month" }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/[0.03] border border-white/10 rounded-xl p-6 hover:border-kupid-gold/30 transition-colors"
            >
              <div className="text-white/50 text-xs uppercase tracking-wider font-medium mb-2">{stat.label}</div>
              <div className={`text-3xl font-bold text-white mb-2 ${stat.color || ''}`}>{stat.value}</div>
              <div className="text-white/30 text-xs">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Products Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Your Products</h2>
            <button className="text-kupid-gold text-sm hover:underline">View All</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + (idx * 0.1) }}
                className="bg-white/[0.03] border border-white/10 rounded-xl p-6 group hover:border-kupid-gold/50 hover:bg-white/[0.04] transition-all duration-300 relative overflow-hidden"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-2xl group-hover:border-kupid-gold/30 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.1)] transition-all">
                    {product.icon}
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium border ${
                    product.status === 'Active' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                    product.status === 'Maintenance' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                    'bg-red-500/10 text-red-400 border-red-500/20'
                  }`}>
                    {product.status}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">{product.name}</h3>
                <div className="flex items-center gap-4 text-sm text-white/50 mb-6">
                   <span>{product.users} Users</span>
                   <span className="w-1 h-1 rounded-full bg-white/20"></span>
                   <span>Last active: {product.lastActive}</span>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-xs text-white/40">
                    <span>Usage</span>
                    <span>{product.usage}</span>
                  </div>
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-kupid-gold rounded-full transition-all duration-1000" 
                      style={{ width: product.usage }}
                    ></div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/5 flex gap-3">
                   <button className="flex-1 py-2 rounded border border-white/10 text-xs font-medium text-white hover:bg-white/5 hover:border-white/20 transition-colors">Manage</button>
                   <button className="flex-1 py-2 rounded border border-white/10 text-xs font-medium text-white hover:bg-white/5 hover:border-white/20 transition-colors">Settings</button>
                </div>
              </motion.div>
            ))}
            
            {/* Add New Placeholder */}
            <motion.button
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.6 }}
               className="border-2 border-dashed border-white/10 rounded-xl p-6 flex flex-col items-center justify-center gap-4 hover:border-kupid-gold/30 hover:bg-white/[0.02] transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/30 group-hover:text-kupid-gold group-hover:bg-kupid-gold/10 transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              </div>
              <span className="text-white/40 font-medium group-hover:text-white transition-colors">Add Service</span>
            </motion.button>
          </div>
        </div>

      </main>
    </div>
  );
};

export default Dashboard;