"use client";
import React, { useState } from 'react';
import { useRouter } from "next/navigation";

import { Calendar, DollarSign, Users, TrendingUp, Clock, CheckCircle, AlertCircle, Package, Plus, Search, Filter, MessageCircle, UserPlus, Eye, Sparkles, Star, Zap, Award, Target, Bell } from 'lucide-react';

const EventManagerDashboard = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [hoveredCard, setHoveredCard] = useState(null);

  const router = useRouter();
  
  const [stats] = useState({
   
    newLeads: 12,
    activeEvents: 8,
    totalRevenue: 485000,
    escrowPending: 150000
  });

  const [events] = useState([
    {
      id: '1',
      customerName: 'Priya Sharma',
      eventType: 'Wedding',
      eventDate: '2025-11-15',
      budget: 500000,
      status: 'in-progress',
      vendors: 8,
      vendorsNeeded: 10,
      daysLeft: 42,
      escrowStatus: 'held',
      escrowAmount: 250000,
      isNewLead: false,
      priority: 'high'
    },
    {
      id: '2',
      customerName: 'Rajesh Kumar',
      eventType: 'Corporate Event',
      eventDate: '2025-10-28',
      budget: 200000,
      status: 'confirmed',
      vendors: 5,
      vendorsNeeded: 5,
      daysLeft: 24,
      escrowStatus: 'held',
      escrowAmount: 200000,
      isNewLead: false,
      priority: 'medium'
    },
    {
      id: '3',
      customerName: 'Anita Patel',
      eventType: 'Birthday Party',
      eventDate: '2025-10-20',
      budget: 75000,
      status: 'lead',
      vendors: 0,
      vendorsNeeded: 3,
      daysLeft: 16,
      escrowStatus: 'pending',
      escrowAmount: 0,
      isNewLead: true,
      priority: 'urgent'
    },
    {
      id: '4',
      customerName: 'Vikram Singh',
      eventType: 'Wedding',
      eventDate: '2025-12-05',
      budget: 800000,
      status: 'in-progress',
      vendors: 10,
      vendorsNeeded: 12,
      daysLeft: 62,
      escrowStatus: 'held',
      escrowAmount: 400000,
      isNewLead: false,
      priority: 'high'
    },
    {
      id: '5',
      customerName: 'Meera Reddy',
      eventType: 'Engagement',
      eventDate: '2025-11-01',
      budget: 150000,
      status: 'lead',
      vendors: 0,
      vendorsNeeded: 5,
      daysLeft: 28,
      escrowStatus: 'pending',
      escrowAmount: 0,
      isNewLead: true,
      priority: 'urgent'
    }
  ]);

  const getStatusConfig = (status) => {
    const configs = {
      lead: { 
        color: 'bg-amber-900 bg-opacity-30 text-amber-400 border-amber-600', 
        icon: <Sparkles className="w-4 h-4" />,
        label: 'New Lead',
        pulse: true
      },
      confirmed: { 
        color: 'bg-blue-900 bg-opacity-30 text-blue-400 border-blue-600', 
        icon: <CheckCircle className="w-4 h-4" />,
        label: 'Confirmed',
        pulse: false
      },
      'in-progress': { 
        color: 'bg-purple-900 bg-opacity-30 text-purple-400 border-purple-600', 
        icon: <Clock className="w-4 h-4" />,
        label: 'In Progress',
        pulse: false
      },
      completed: { 
        color: 'bg-emerald-900 bg-opacity-30 text-emerald-400 border-emerald-600', 
        icon: <Award className="w-4 h-4" />,
        label: 'Completed',
        pulse: false
      }
    };
    return configs[status] || configs.lead;
  };

  const filteredEvents = events.filter(e => {
    if (activeTab === 'all') return true;
    if (activeTab === 'leads') return e.status === 'lead';
    if (activeTab === 'active') return e.status === 'in-progress' || e.status === 'confirmed';
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Creative dark background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
       
        {/* Geometric shapes */}
        <div className="absolute top-20 left-20 w-32 h-32 border border-purple-500 opacity-20 rounded-2xl rotate-12"></div>
        <div className="absolute bottom-40 right-32 w-24 h-24 border border-pink-500 opacity-20 rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 w-20 h-20 border-2 border-amber-500 opacity-15 rounded-xl rotate-45"></div>
        
        {/* Floating particles */}
        <div className="absolute top-1/4 right-1/3 w-2 h-2 bg-purple-400 opacity-60 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-1.5 h-1.5 bg-pink-400 opacity-60 rounded-full"></div>
        <div className="absolute bottom-1/3 right-1/2 w-2 h-2 bg-amber-400 opacity-60 rounded-full"></div>
        <div className="absolute top-3/4 left-1/3 w-1.5 h-1.5 bg-purple-400 opacity-50 rounded-full"></div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-800 to-transparent opacity-5"></div>
      </div>

      {/* Header */}
      <div className="relative z-20 bg-gray-900 bg-opacity-80 backdrop-blur-xl border-b border-gray-800 sticky top-0 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-br from-purple-600 via-pink-600 to-amber-500 rounded-xl shadow-lg shadow-purple-500/50">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Event Manager</h1>
                <p className="text-gray-400 text-sm">Dashboard Overview</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2.5 bg-gray-800 hover:bg-gray-700 rounded-xl border border-gray-700 transition-all">
                <Bell className="w-5 h-5 text-gray-300" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg">3</span>
              </button>
              <button className="px-4 py-2.5 bg-gray-800 hover:bg-gray-700 rounded-xl border border-gray-700 transition-all text-gray-300 text-sm font-medium flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filter
              </button>
              <button onClick={() => router.push("/Managers/Leads")} className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-purple-700  rounded-xl shadow-lg transition-all text-white text-sm font-semibold flex items-center gap-2">
                <Plus className="w-4 h-4" />
                View Leads
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
          {[
            { icon: Sparkles, label: 'New Leads', value: stats.newLeads, bgColor: 'from-pink-500 to-pink-600', badge: stats.newLeads, trend: '+12%' },
            { icon: Zap, label: 'Active Events', value: stats.activeEvents, bgColor: 'from-blue-600 to-cyan-600', trend: '+5%' },
            { icon: DollarSign, label: 'Total Revenue', value: `₹${(stats.totalRevenue / 1000).toFixed(0)}K`, bgColor: 'from-emerald-600 to-teal-600', trend: '+18%' },
            { icon: Target, label: 'Escrow Pending', value: `₹${(stats.escrowPending / 1000).toFixed(0)}K`, bgColor: 'from-orange-600 to-amber-600' }
          ].map((stat, i) => (
            <div key={i} className="group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-5 border border-gray-700 hover:border-purple-500 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 transition-all duration-300">
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgColor} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity`}></div>
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-2.5 bg-gradient-to-br ${stat.bgColor} rounded-xl shadow-lg shadow-purple-500/30 group-hover:scale-110 group-hover:shadow-purple-500/50 transition-all`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    {stat.badge && (
                      <span className={`px-2.5 py-1 bg-gradient-to-r ${stat.bgColor} text-white rounded-full text-xs font-bold shadow-lg`}>{stat.badge}</span>
                    )}
                    {stat.trend && (
                      <span className="text-emerald-400 text-xs font-semibold flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        {stat.trend}
                      </span>
                    )}
                  </div>
                </div>
                <h3 className="text-gray-500 text-xs font-semibold mb-1 uppercase tracking-wide">{stat.label}</h3>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Events Section */}
        <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl border border-gray-700 shadow-2xl overflow-hidden">
          {/* Tabs */}
          <div className="p-5 border-b border-gray-700 bg-gradient-to-r from-gray-900 to-gray-800">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex gap-2">
                {[
                  { id: 'all', label: 'All Events', icon: Package },
                  { id: 'leads', label: 'New Leads', icon: Sparkles, count: events.filter(e => e.status === 'lead').length },
                  { id: 'active', label: 'Active', icon: Zap }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg shadow-purple-500/50'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <tab.icon className="w-4 h-4" />
                      {tab.label}
                      {tab.count > 0 && activeTab !== tab.id && (
                        <span className="px-2 py-0.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full text-xs font-bold">{tab.count}</span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3 bg-gray-700 px-4 py-2 rounded-xl border border-gray-600">
                <Search className="w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search events..."
                  className="bg-transparent border-none outline-none text-gray-200 placeholder-gray-400 w-48 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Events List */}
          <div className="p-5 space-y-4">
            {filteredEvents.map((event, idx) => {
              const statusConfig = getStatusConfig(event.status);
              return (
                <div
                  key={event.id}
                  onMouseEnter={() => setHoveredCard(event.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className="group"
                >
                  <div className={`relative overflow-hidden bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-2xl p-5 transition-all duration-300 ${hoveredCard === event.id ? 'border-2 border-purple-500 shadow-2xl shadow-purple-500/30 scale-[1.02] -translate-y-1' : 'border-2 border-gray-700 shadow-lg'}`}>
                    {/* Decorative gradient accent */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-600 to-transparent opacity-20 rounded-bl-full"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-pink-600 to-transparent opacity-15 rounded-tr-full"></div>
                    
                    <div className="relative">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            {event.isNewLead && (
                              <span className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-lg animate-pulse">
                                <Star className="w-3 h-3" />
                                NEW
                              </span>
                            )}
                            <h3 className="text-xl font-bold text-white">{event.customerName}</h3>
                            <span className={`px-3 py-1 rounded-lg text-xs font-semibold border flex items-center gap-1.5 shadow-sm ${statusConfig.color}`}>
                              {statusConfig.icon}
                              {statusConfig.label}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <p className="text-gray-300 text-sm font-semibold">{event.eventType}</p>
                            {event.priority === 'urgent' && (
                              <span className="px-2 py-0.5 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded text-xs font-bold shadow-sm">URGENT</span>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <button className="p-2 bg-gray-700 hover:bg-purple-600 rounded-lg transition-all text-gray-300 hover:text-white shadow-sm hover:shadow-md">
                            <MessageCircle className="w-4 h-4" />
                          </button>
                          <button className="p-2 bg-gray-700 hover:bg-purple-600 rounded-lg transition-all text-gray-300 hover:text-white shadow-sm hover:shadow-md">
                            <Eye className="w-4 h-4" />
                          </button>
                          {event.status === 'lead' ? (
                            <button className="px-5 py-2 bg-amber-400 hover:from-amber-600 hover:to-orange-600 text-white rounded-lg transition-all text-sm font-semibold shadow-md hover:shadow-lg">
                              Review Lead ⚡
                            </button>
                          ) : (
                            <button className="px-5 py-2 bg-purple-700 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg transition-all text-sm font-semibold shadow-md hover:shadow-lg">
                              Manage
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
                        {[
                          { icon: Calendar, label: 'Date', value: new Date(event.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }), bgColor: 'bg-white/30', borderColor: 'border-blue-500', textColor: 'text-blue-300' },
                          { icon: DollarSign, label: 'Budget', value: `₹${(event.budget / 1000).toFixed(0)}K`, bgColor: 'bg-white/30', borderColor: 'border-emerald-500', textColor: 'text-emerald-300' },
                          { icon: Users, label: 'Vendors', value: `${event.vendors}/${event.vendorsNeeded}`, bgColor: 'bg-white/30', borderColor: 'border-purple-500', textColor: 'text-purple-300' },
                          { icon: Clock, label: 'Days Left', value: `${event.daysLeft}d`, bgColor: 'bg-white/30', borderColor: 'border-orange-500', textColor: 'text-orange-300' },
                          { icon: Package, label: 'Escrow', value: event.escrowAmount > 0 ? `₹${(event.escrowAmount / 1000).toFixed(0)}K` : '—', bgColor: 'bg-white/30', borderColor: 'border-indigo-500', textColor: 'text-indigo-300' }
                        ].map((stat, i) => (
                          <div key={i} className={`bg-gradient-to-br ${stat.bgColor} bg-opacity-20 rounded-xl p-3 border ${stat.borderColor} border-opacity-30 hover:shadow-lg hover:scale-105 transition-all backdrop-blur-sm`}>
                            <div className="flex items-center gap-2">
                              <div className={`p-1.5 bg-gradient-to-br ${stat.bgColor} rounded-lg shadow-md`}>
                                <stat.icon className="w-3.5 h-3.5 text-white" />
                              </div>
                              <div>
                                <p className={`${stat.textColor} text-xs font-bold`}>{stat.label}</p>
                                <p className="text-white text-sm font-black">{stat.value}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Progress Bar */}
                      {event.vendors < event.vendorsNeeded && event.status !== 'lead' && (
                        <div className="mt-4 flex items-center gap-3 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-4 border border-purple-500 border-opacity-30 shadow-lg">
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-purple-400 text-xs font-bold">Vendor Progress</span>
                              <span className="text-white text-xs font-black">{Math.round((event.vendors / event.vendorsNeeded) * 100)}%</span>
                            </div>
                            <div className="h-2.5 bg-gray-700 rounded-full overflow-hidden shadow-inner">
                              <div
                                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000 shadow-sm"
                                style={{ width: `${(event.vendors / event.vendorsNeeded) * 100}%` }}
                              ></div>
                            </div>
                          </div>
                          <button className="px-5 py-2.5 bg-pink-600 text-white rounded-xl hover:shadow-lg transition-all text-sm font-bold flex items-center gap-2 hover:scale-105 whitespace-nowrap shadow-md">
                            <UserPlus className="w-4 h-4" />
                            Assign ({event.vendorsNeeded - event.vendors})
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventManagerDashboard;
















// "use client";
// import React, { useState } from 'react';
// import { Calendar, DollarSign, Users, TrendingUp, Clock, CheckCircle, AlertCircle, Package, Plus, Search, Filter, MessageCircle, UserPlus, Eye, Sparkles, Star, Zap, Award, Target, Bell } from 'lucide-react';

// const EventManagerDashboard = () => {
//   const [activeTab, setActiveTab] = useState('all');
//   const [hoveredCard, setHoveredCard] = useState(null);
  
//   const [stats] = useState({
//     newLeads: 12,
//     activeEvents: 8,
//     totalRevenue: 485000,
//     escrowPending: 150000
//   });

//   const [events] = useState([
//     {
//       id: '1',
//       customerName: 'Priya Sharma',
//       eventType: 'Wedding',
//       eventDate: '2025-11-15',
//       budget: 500000,
//       status: 'in-progress',
//       vendors: 8,
//       vendorsNeeded: 10,
//       daysLeft: 42,
//       escrowStatus: 'held',
//       escrowAmount: 250000,
//       isNewLead: false,
//       priority: 'high'
//     },
//     {
//       id: '2',
//       customerName: 'Rajesh Kumar',
//       eventType: 'Corporate Event',
//       eventDate: '2025-10-28',
//       budget: 200000,
//       status: 'confirmed',
//       vendors: 5,
//       vendorsNeeded: 5,
//       daysLeft: 24,
//       escrowStatus: 'held',
//       escrowAmount: 200000,
//       isNewLead: false,
//       priority: 'medium'
//     },
//     {
//       id: '3',
//       customerName: 'Anita Patel',
//       eventType: 'Birthday Party',
//       eventDate: '2025-10-20',
//       budget: 75000,
//       status: 'lead',
//       vendors: 0,
//       vendorsNeeded: 3,
//       daysLeft: 16,
//       escrowStatus: 'pending',
//       escrowAmount: 0,
//       isNewLead: true,
//       priority: 'urgent'
//     },
//     {
//       id: '4',
//       customerName: 'Vikram Singh',
//       eventType: 'Wedding',
//       eventDate: '2025-12-05',
//       budget: 800000,
//       status: 'in-progress',
//       vendors: 10,
//       vendorsNeeded: 12,
//       daysLeft: 62,
//       escrowStatus: 'held',
//       escrowAmount: 400000,
//       isNewLead: false,
//       priority: 'high'
//     },
//     {
//       id: '5',
//       customerName: 'Meera Reddy',
//       eventType: 'Engagement',
//       eventDate: '2025-11-01',
//       budget: 150000,
//       status: 'lead',
//       vendors: 0,
//       vendorsNeeded: 5,
//       daysLeft: 28,
//       escrowStatus: 'pending',
//       escrowAmount: 0,
//       isNewLead: true,
//       priority: 'urgent'
//     }
//   ]);

//   const getStatusConfig = (status) => {
//     const configs = {
//       lead: { 
//         color: 'bg-amber-900 bg-opacity-30 text-amber-400 border-amber-600', 
//         icon: <Sparkles className="w-4 h-4" />,
//         label: 'New Lead',
//         pulse: true
//       },
//       confirmed: { 
//         color: 'bg-blue-900 bg-opacity-30 text-blue-400 border-blue-600', 
//         icon: <CheckCircle className="w-4 h-4" />,
//         label: 'Confirmed',
//         pulse: false
//       },
//       'in-progress': { 
//         color: 'bg-purple-900 bg-opacity-30 text-purple-400 border-purple-600', 
//         icon: <Clock className="w-4 h-4" />,
//         label: 'In Progress',
//         pulse: false
//       },
//       completed: { 
//         color: 'bg-emerald-900 bg-opacity-30 text-emerald-400 border-emerald-600', 
//         icon: <Award className="w-4 h-4" />,
//         label: 'Completed',
//         pulse: false
//       }
//     };
//     return configs[status] || configs.lead;
//   };

//   const filteredEvents = events.filter(e => {
//     if (activeTab === 'all') return true;
//     if (activeTab === 'leads') return e.status === 'lead';
//     if (activeTab === 'active') return e.status === 'in-progress' || e.status === 'confirmed';
//     return true;
//   });

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
//       {/* Creative dark background elements */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {/* Glowing gradient orbs */}
//         <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-600 opacity-20 rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute top-1/3 -left-32 w-80 h-80 bg-pink-600 opacity-15 rounded-full blur-3xl"></div>
//         <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-amber-500 opacity-10 rounded-full blur-3xl"></div>
        
//         {/* Geometric shapes */}
//         <div className="absolute top-20 left-20 w-32 h-32 border border-purple-500 opacity-20 rounded-2xl rotate-12"></div>
//         <div className="absolute bottom-40 right-32 w-24 h-24 border border-pink-500 opacity-20 rounded-full"></div>
//         <div className="absolute top-1/2 left-1/2 w-20 h-20 border-2 border-amber-500 opacity-15 rounded-xl rotate-45"></div>
        
//         {/* Floating particles */}
//         <div className="absolute top-1/4 right-1/3 w-2 h-2 bg-purple-400 opacity-60 rounded-full"></div>
//         <div className="absolute top-1/2 left-1/4 w-1.5 h-1.5 bg-pink-400 opacity-60 rounded-full"></div>
//         <div className="absolute bottom-1/3 right-1/2 w-2 h-2 bg-amber-400 opacity-60 rounded-full"></div>
//         <div className="absolute top-3/4 left-1/3 w-1.5 h-1.5 bg-purple-400 opacity-50 rounded-full"></div>
        
//         {/* Subtle grid pattern */}
//         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-800 to-transparent opacity-5"></div>
//       </div>

//       {/* Header */}
//       <div className="relative z-20 bg-gray-900 bg-opacity-80 backdrop-blur-xl border-b border-gray-800 sticky top-0 shadow-2xl">
//         <div className="max-w-7xl mx-auto px-6 py-4">
//           <div className="flex justify-between items-center">
//             <div className="flex items-center gap-3">
//               <div className="p-2.5 bg-gradient-to-br from-purple-600 via-pink-600 to-amber-500 rounded-xl shadow-lg shadow-purple-500/50">
//                 <Sparkles className="w-6 h-6 text-white" />
//               </div>
//               <div>
//                 <h1 className="text-2xl font-bold text-white">Event Manager</h1>
//                 <p className="text-gray-400 text-sm">Dashboard Overview</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-3">
//               <button className="relative p-2.5 bg-gray-800 hover:bg-gray-700 rounded-xl border border-gray-700 transition-all">
//                 <Bell className="w-5 h-5 text-gray-300" />
//                 <span className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg">3</span>
//               </button>
//               <button className="px-4 py-2.5 bg-gray-800 hover:bg-gray-700 rounded-xl border border-gray-700 transition-all text-gray-300 text-sm font-medium flex items-center gap-2">
//                 <Filter className="w-4 h-4" />
//                 Filter
//               </button>
//               <button className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-xl shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-all text-white text-sm font-semibold flex items-center gap-2">
//                 <Plus className="w-4 h-4" />
//                 New Event
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="relative z-10 max-w-7xl mx-auto px-6 py-6">
//         {/* Stats Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
//           {[
//             { icon: Sparkles, label: 'New Leads', value: stats.newLeads, bgColor: 'from-purple-600 to-pink-600', badge: stats.newLeads, trend: '+12%' },
//             { icon: Zap, label: 'Active Events', value: stats.activeEvents, bgColor: 'from-blue-600 to-cyan-600', trend: '+5%' },
//             { icon: DollarSign, label: 'Total Revenue', value: `₹${(stats.totalRevenue / 1000).toFixed(0)}K`, bgColor: 'from-emerald-600 to-teal-600', trend: '+18%' },
//             { icon: Target, label: 'Escrow Pending', value: `₹${(stats.escrowPending / 1000).toFixed(0)}K`, bgColor: 'from-orange-600 to-amber-600' }
//           ].map((stat, i) => (
//             <div key={i} className="group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-5 border border-gray-700 hover:border-purple-500 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105 transition-all duration-300">
//               <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgColor} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity`}></div>
//               <div className="relative">
//                 <div className="flex items-start justify-between mb-4">
//                   <div className={`p-2.5 bg-gradient-to-br ${stat.bgColor} rounded-xl shadow-lg shadow-purple-500/30 group-hover:scale-110 group-hover:shadow-purple-500/50 transition-all`}>
//                     <stat.icon className="w-5 h-5 text-white" />
//                   </div>
//                   <div className="flex flex-col items-end gap-1">
//                     {stat.badge && (
//                       <span className={`px-2.5 py-1 bg-gradient-to-r ${stat.bgColor} text-white rounded-full text-xs font-bold shadow-lg`}>{stat.badge}</span>
//                     )}
//                     {stat.trend && (
//                       <span className="text-emerald-400 text-xs font-semibold flex items-center gap-1">
//                         <TrendingUp className="w-3 h-3" />
//                         {stat.trend}
//                       </span>
//                     )}
//                   </div>
//                 </div>
//                 <h3 className="text-gray-500 text-xs font-semibold mb-1 uppercase tracking-wide">{stat.label}</h3>
//                 <p className="text-3xl font-bold text-white">{stat.value}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Events Section */}
//         <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl border border-gray-700 shadow-2xl overflow-hidden">
//           {/* Tabs */}
//           <div className="p-5 border-b border-gray-700 bg-gradient-to-r from-gray-900 to-gray-800">
//             <div className="flex items-center justify-between flex-wrap gap-4">
//               <div className="flex gap-2">
//                 {[
//                   { id: 'all', label: 'All Events', icon: Package },
//                   { id: 'leads', label: 'New Leads', icon: Sparkles, count: events.filter(e => e.status === 'lead').length },
//                   { id: 'active', label: 'Active', icon: Zap }
//                 ].map((tab) => (
//                   <button
//                     key={tab.id}
//                     onClick={() => setActiveTab(tab.id)}
//                     className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
//                       activeTab === tab.id
//                         ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50'
//                         : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//                     }`}
//                   >
//                     <div className="flex items-center gap-2">
//                       <tab.icon className="w-4 h-4" />
//                       {tab.label}
//                       {tab.count > 0 && activeTab !== tab.id && (
//                         <span className="px-2 py-0.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full text-xs font-bold">{tab.count}</span>
//                       )}
//                     </div>
//                   </button>
//                 ))}
//               </div>
//               <div className="flex items-center gap-3 bg-gray-700 px-4 py-2 rounded-xl border border-gray-600">
//                 <Search className="w-4 h-4 text-gray-400" />
//                 <input
//                   type="text"
//                   placeholder="Search events..."
//                   className="bg-transparent border-none outline-none text-gray-200 placeholder-gray-400 w-48 text-sm"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Events List */}
//           <div className="p-5 space-y-4">
//             {filteredEvents.map((event, idx) => {
//               const statusConfig = getStatusConfig(event.status);
//               return (
//                 <div
//                   key={event.id}
//                   onMouseEnter={() => setHoveredCard(event.id)}
//                   onMouseLeave={() => setHoveredCard(null)}
//                   className="group"
//                 >
//                   <div className={`relative overflow-hidden bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-2xl p-5 transition-all duration-300 ${hoveredCard === event.id ? 'border-2 border-purple-500 shadow-2xl shadow-purple-500/30 scale-[1.02] -translate-y-1' : 'border-2 border-gray-700 shadow-lg'}`}>
//                     {/* Decorative gradient accent */}
//                     <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-600 to-transparent opacity-20 rounded-bl-full"></div>
//                     <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-pink-600 to-transparent opacity-15 rounded-tr-full"></div>
                    
//                     <div className="relative">
//                       {/* Header */}
//                       <div className="flex items-start justify-between mb-4">
//                         <div className="flex-1">
//                           <div className="flex items-center gap-2 mb-2">
//                             {event.isNewLead && (
//                               <span className="px-3 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow-lg animate-pulse">
//                                 <Star className="w-3 h-3" />
//                                 NEW
//                               </span>
//                             )}
//                             <h3 className="text-xl font-bold text-white">{event.customerName}</h3>
//                             <span className={`px-3 py-1 rounded-lg text-xs font-semibold border flex items-center gap-1.5 shadow-sm ${statusConfig.color}`}>
//                               {statusConfig.icon}
//                               {statusConfig.label}
//                             </span>
//                           </div>
//                           <div className="flex items-center gap-2">
//                             <p className="text-gray-300 text-sm font-semibold">{event.eventType}</p>
//                             {event.priority === 'urgent' && (
//                               <span className="px-2 py-0.5 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded text-xs font-bold shadow-sm">URGENT</span>
//                             )}
//                           </div>
//                         </div>
                        
//                         <div className="flex gap-2">
//                           <button className="p-2 bg-gray-700 hover:bg-purple-600 rounded-lg transition-all text-gray-300 hover:text-white shadow-sm hover:shadow-md">
//                             <MessageCircle className="w-4 h-4" />
//                           </button>
//                           <button className="p-2 bg-gray-700 hover:bg-purple-600 rounded-lg transition-all text-gray-300 hover:text-white shadow-sm hover:shadow-md">
//                             <Eye className="w-4 h-4" />
//                           </button>
//                           {event.status === 'lead' ? (
//                             <button className="px-5 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-lg transition-all text-sm font-semibold shadow-md hover:shadow-lg">
//                               Review Lead ⚡
//                             </button>
//                           ) : (
//                             <button className="px-5 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg transition-all text-sm font-semibold shadow-md hover:shadow-lg">
//                               Manage
//                             </button>
//                           )}
//                         </div>
//                       </div>

//                       {/* Stats Grid */}
//                       <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
//                         {[
//                           { icon: Calendar, label: 'Date', value: new Date(event.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }), bgColor: 'from-blue-600 to-blue-700', borderColor: 'border-blue-500', textColor: 'text-blue-300' },
//                           { icon: DollarSign, label: 'Budget', value: `₹${(event.budget / 1000).toFixed(0)}K`, bgColor: 'from-emerald-600 to-emerald-700', borderColor: 'border-emerald-500', textColor: 'text-emerald-300' },
//                           { icon: Users, label: 'Vendors', value: `${event.vendors}/${event.vendorsNeeded}`, bgColor: 'from-purple-600 to-purple-700', borderColor: 'border-purple-500', textColor: 'text-purple-300' },
//                           { icon: Clock, label: 'Days Left', value: `${event.daysLeft}d`, bgColor: 'from-orange-600 to-orange-700', borderColor: 'border-orange-500', textColor: 'text-orange-300' },
//                           { icon: Package, label: 'Escrow', value: event.escrowAmount > 0 ? `₹${(event.escrowAmount / 1000).toFixed(0)}K` : '—', bgColor: 'from-indigo-600 to-indigo-700', borderColor: 'border-indigo-500', textColor: 'text-indigo-300' }
//                         ].map((stat, i) => (
//                           <div key={i} className={`bg-gradient-to-br ${stat.bgColor} bg-opacity-20 rounded-xl p-3 border ${stat.borderColor} border-opacity-30 hover:shadow-lg hover:scale-105 transition-all backdrop-blur-sm`}>
//                             <div className="flex items-center gap-2">
//                               <div className={`p-1.5 bg-gradient-to-br ${stat.bgColor} rounded-lg shadow-md`}>
//                                 <stat.icon className="w-3.5 h-3.5 text-white" />
//                               </div>
//                               <div>
//                                 <p className={`${stat.textColor} text-xs font-bold`}>{stat.label}</p>
//                                 <p className="text-white text-sm font-black">{stat.value}</p>
//                               </div>
//                             </div>
//                           </div>
//                         ))}
//                       </div>

//                       {/* Progress Bar */}
//                       {event.vendors < event.vendorsNeeded && event.status !== 'lead' && (
//                         <div className="mt-4 flex items-center gap-3 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-4 border border-purple-500 border-opacity-30 shadow-lg">
//                           <div className="flex-1">
//                             <div className="flex items-center justify-between mb-2">
//                               <span className="text-purple-400 text-xs font-bold">Vendor Progress</span>
//                               <span className="text-white text-xs font-black">{Math.round((event.vendors / event.vendorsNeeded) * 100)}%</span>
//                             </div>
//                             <div className="h-2.5 bg-gray-700 rounded-full overflow-hidden shadow-inner">
//                               <div
//                                 className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000 shadow-sm"
//                                 style={{ width: `${(event.vendors / event.vendorsNeeded) * 100}%` }}
//                               ></div>
//                             </div>
//                           </div>
//                           <button className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-xl hover:shadow-lg transition-all text-sm font-bold flex items-center gap-2 hover:scale-105 whitespace-nowrap shadow-md">
//                             <UserPlus className="w-4 h-4" />
//                             Assign ({event.vendorsNeeded - event.vendors})
//                           </button>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EventManagerDashboard;