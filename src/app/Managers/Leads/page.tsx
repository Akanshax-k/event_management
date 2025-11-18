"use client";

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Calendar, DollarSign, Users, Star, Filter, Search, Clock, CheckCircle, XCircle } from 'lucide-react';

interface Lead {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  location: string;
  guestCount: number;
  budget: string;
  requirements: string;
  status: 'new' | 'contacted' | 'accepted' | 'rejected';
  receivedAt: string;
  priority: 'high' | 'medium' | 'low';
}

const EventManagerLeads: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const [leads] = useState<Lead[]>([
    {
      id: '1',
      customerName: 'Neha Kapoor',
      email: 'neha.kapoor@gmail.com',
      phone: '+91 98765 43210',
      eventType: 'Wedding',
      eventDate: '2025-12-15',
      location: 'Mumbai, Maharashtra',
      guestCount: 500,
      budget: '₹8-10 Lakhs',
      requirements: 'Looking for premium wedding planning with traditional ceremonies. Need caterer, decorator, photographer, and DJ.',
      status: 'new',
      receivedAt: '2 hours ago',
      priority: 'high'
    },
    {
      id: '2',
      customerName: 'Amit Verma',
      email: 'amit.v@company.com',
      phone: '+91 87654 32109',
      eventType: 'Corporate Event',
      eventDate: '2025-11-05',
      location: 'Gurgaon, Haryana',
      guestCount: 200,
      budget: '₹3-4 Lakhs',
      requirements: 'Annual company celebration event. Need venue, catering, and entertainment setup.',
      status: 'contacted',
      receivedAt: '5 hours ago',
      priority: 'medium'
    },
    {
      id: '3',
      customerName: 'Pooja Mehta',
      email: 'pooja.mehta@email.com',
      phone: '+91 76543 21098',
      eventType: 'Birthday Party',
      eventDate: '2025-10-25',
      location: 'Bangalore, Karnataka',
      guestCount: 100,
      budget: '₹1-1.5 Lakhs',
      requirements: '25th birthday celebration. Looking for venue decoration, cake, and photography.',
      status: 'new',
      receivedAt: '1 day ago',
      priority: 'low'
    },
    {
      id: '4',
      customerName: 'Rohit Sharma',
      email: 'rohit.s@gmail.com',
      phone: '+91 65432 10987',
      eventType: 'Engagement',
      eventDate: '2025-11-20',
      location: 'Jaipur, Rajasthan',
      guestCount: 300,
      budget: '₹4-5 Lakhs',
      requirements: 'Traditional Rajasthani style engagement ceremony with cultural performances.',
      status: 'accepted',
      receivedAt: '2 days ago',
      priority: 'high'
    },
    {
      id: '5',
      customerName: 'Pooja Mehta',
      email: 'pooja.mehta@email.com',
      phone: '+91 76543 21098',
      eventType: 'Birthday Party',
      eventDate: '2025-10-25',
      location: 'Bangalore, Karnataka',
      guestCount: 100,
      budget: '₹1-1.5 Lakhs',
      requirements: '25th birthday celebration. Looking for venue decoration, cake, and photography.',
      status: 'new',
      receivedAt: '1 day ago',
      priority: 'low'
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-cyan-500/20 text-cyan-300 border-cyan-400/50';
      case 'contacted': return 'bg-yellow-500/20 text-yellow-300 border-yellow-400/50';
      case 'accepted': return 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50';
      case 'rejected': return 'bg-rose-500/20 text-rose-300 border-rose-400/50';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-400/50';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-rose-500 shadow-rose-500/50';
      case 'medium': return 'bg-amber-500 shadow-amber-500/50';
      case 'low': return 'bg-emerald-500 shadow-emerald-500/50';
      default: return 'bg-gray-500';
    }
  };

  const filteredLeads = leads.filter(lead => {
    if (selectedFilter !== 'all' && lead.status !== selectedFilter) return false;
    if (searchTerm && !lead.customerName.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !lead.eventType.toLowerCase().includes(searchTerm.toLowerCase())) return false;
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
      <div className="relative bg-black/40 backdrop-blur-xl border-b border-purple-500/20 sticky top-0 z-20 shadow-2xl shadow-purple-500/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-2xl">
                LEADS
              </h1>
              <p className="text-gray-400 mt-1 font-medium">Manage incoming customer requests</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-4 py-2 bg-gradient-to-r from-purple-600/30 to-cyan-600/30 text-cyan-300 rounded-xl text-sm font-bold border border-cyan-400/30 shadow-lg shadow-cyan-500/20">
                {filteredLeads.length} Active Leads
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Leads List */}
          <div className="col-span-12 lg:col-span-5 ">
            {/* Search & Filter */}
            <div className="bg-gradient-to-br from-gray-900/90 via-black to-gray-900/80 backdrop-blur-2xl rounded-2xl shadow-2xl border border-purple-500/30 p-5 mb-5 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-cyan-600/5"></div>
              <div className="relative z-10">
                <div className="flex gap-3 mb-4">
                  <div className="flex-1 relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400 transition-all group-hover:text-cyan-400" />
                    <input
                      type="text"
                      placeholder="Search leads..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-black/60 border-2 border-gray-800 text-gray-200 placeholder-gray-600 rounded-xl focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all font-medium"
                    />
                  </div>
                  <button className="p-3 border-2 border-gray-800 bg-black/60 rounded-xl hover:bg-purple-600/20 hover:border-purple-500/50 transition-all group">
                    <Filter className="w-5 h-5 text-purple-400 group-hover:text-cyan-400 transition-colors" />
                  </button>
                </div>
                
                <div className="flex gap-2">
                  {['all', 'new', 'contacted', 'accepted'].map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setSelectedFilter(filter)}
                      className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                        selectedFilter === filter
                          ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-500/50 scale-105'
                          : 'bg-gray-900/80 text-gray-400 hover:bg-gray-800 hover:text-white border border-gray-800'
                      }`}
                    >
                      {filter.charAt(0).toUpperCase() + filter.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Leads Cards */}
            <div className="space-y-4 max-h-[calc(100vh-300px)] overflow-y-auto pr-2 custom-scrollbar">
              {filteredLeads.map((lead) => (
                <div
                  key={lead.id}
                  onClick={() => setSelectedLead(lead)}
                  className={`group relative bg-gradient-to-br from-gray-900/90 via-black to-gray-900/80 backdrop-blur-xl rounded-2xl shadow-2xl border-2 p-5 cursor-pointer transition-all duration-300 hover:scale-[1.02] ${
                    selectedLead?.id === lead.id 
                      ? 'border-purple-500/70 shadow-purple-500/30' 
                      : 'border-gray-800 hover:border-purple-500/40 hover:shadow-purple-500/20'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-cyan-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`w-3 h-3 rounded-full ${getPriorityColor(lead.priority)} shadow-xl animate-pulse`} />
                          <h3 className="font-bold text-gray-100 text-lg">{lead.customerName}</h3>
                        </div>
                        <p className="text-sm text-purple-300 font-semibold">{lead.eventType}</p>
                      </div>
                      <span className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 ${getStatusColor(lead.status)} shadow-lg`}>
                        {lead.status.toUpperCase()}
                      </span>
                    </div>

                    <div className="space-y-3 text-sm mb-4">
                      <div className="flex items-center gap-3 text-gray-300 bg-black/40 rounded-lg p-2 border border-gray-800">
                        <Calendar className="w-4 h-4 text-purple-400" />
                        <span className="font-medium">{new Date(lead.eventDate).toLocaleDateString('en-IN')}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-300 bg-black/40 rounded-lg p-2 border border-gray-800">
                        <MapPin className="w-4 h-4 text-cyan-400" />
                        <span className="font-medium">{lead.location}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-300 bg-black/40 rounded-lg p-2 border border-gray-800">
                        <DollarSign className="w-4 h-4 text-emerald-400" />
                        <span className="font-medium">{lead.budget}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-800 flex items-center justify-between">
                      <span className="text-xs text-gray-500 flex items-center gap-2 font-semibold">
                        <Clock className="w-4 h-4" />
                        {lead.receivedAt}
                      </span>
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-emerald-500/20 rounded-lg transition-all border border-transparent hover:border-emerald-500/50">
                          <CheckCircle className="w-5 h-5 text-emerald-400" />
                        </button>
                        <button className="p-2 hover:bg-rose-500/20 rounded-lg transition-all border border-transparent hover:border-rose-500/50">
                          <XCircle className="w-5 h-5 text-rose-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lead Details */}
          <div className="col-span-12 lg:col-span-7">
            {selectedLead ? (
              <div className="bg-gradient-to-br from-gray-900/90 via-black to-gray-900/80 backdrop-blur-2xl rounded-2xl shadow-2xl border-2 border-purple-500/30 overflow-hidden sticky top-24">
                <div className="bg-gradient-to-r from-white/30 via-white/40 to-white/60 p-8 text-white relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/30"></div>
                  <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-5">
                      <div>
                        <h2 className="text-3xl font-black mb-2 drop-shadow-lg">{selectedLead.customerName}</h2>
                        <p className="text-purple-100 text-lg font-semibold">{selectedLead.eventType}</p>
                      </div>
                      <div className={`w-4 h-4 rounded-full ${getPriorityColor(selectedLead.priority)} shadow-2xl animate-pulse`} />
                    </div>
                    <div className="flex gap-5 text-sm">
                      <span className="flex items-center gap-2 font-semibold">
                        <Clock className="w-5 h-5" />
                        {selectedLead.receivedAt}
                      </span>
                      <span className="px-4 py-1.5 rounded-xl text-xs font-bold bg-white/20 backdrop-blur-md border border-white/30">
                        {selectedLead.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-8 space-y-8">
                  {/* Contact Info */}
                  <div>
                    <h3 className="text-sm font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-4 uppercase tracking-wider">Contact Information</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-4 p-4 bg-black/60 border-2 border-gray-800 rounded-xl hover:border-purple-500/30 transition-all group">
                        <div className="p-3 bg-purple-600/20 rounded-lg border border-purple-500/30 group-hover:bg-purple-600/30 transition-all">
                          <Mail className="w-5 h-5 text-purple-400" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-bold uppercase tracking-wide">Email</p>
                          <p className="text-sm font-bold text-gray-200">{selectedLead.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 bg-black/60 border-2 border-gray-800 rounded-xl hover:border-cyan-500/30 transition-all group">
                        <div className="p-3 bg-cyan-600/20 rounded-lg border border-cyan-500/30 group-hover:bg-cyan-600/30 transition-all">
                          <Phone className="w-5 h-5 text-cyan-400" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-bold uppercase tracking-wide">Phone</p>
                          <p className="text-sm font-bold text-gray-200">{selectedLead.phone}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Event Details */}
                  <div>
                    <h3 className="text-sm font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-4 uppercase tracking-wider">Event Details</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-gradient-to-br from-blue-600/20 to-blue-800/20 border-2 border-blue-500/30 rounded-xl hover:border-blue-400/50 transition-all group">
                        <div className="p-2 bg-blue-500/20 rounded-lg w-fit mb-3 border border-blue-400/30">
                          <Calendar className="w-6 h-6 text-blue-400" />
                        </div>
                        <p className="text-xs text-gray-500 font-bold uppercase">Event Date</p>
                        <p className="text-base font-bold text-gray-100 mt-1">{new Date(selectedLead.eventDate).toLocaleDateString('en-IN')}</p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-purple-600/20 to-purple-800/20 border-2 border-purple-500/30 rounded-xl hover:border-purple-400/50 transition-all group">
                        <div className="p-2 bg-purple-500/20 rounded-lg w-fit mb-3 border border-purple-400/30">
                          <MapPin className="w-6 h-6 text-purple-400" />
                        </div>
                        <p className="text-xs text-gray-500 font-bold uppercase">Location</p>
                        <p className="text-base font-bold text-gray-100 mt-1">{selectedLead.location}</p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-pink-600/20 to-pink-800/20 border-2 border-pink-500/30 rounded-xl hover:border-pink-400/50 transition-all group">
                        <div className="p-2 bg-pink-500/20 rounded-lg w-fit mb-3 border border-pink-400/30">
                          <Users className="w-6 h-6 text-pink-400" />
                        </div>
                        <p className="text-xs text-gray-500 font-bold uppercase">Guest Count</p>
                        <p className="text-base font-bold text-gray-100 mt-1">{selectedLead.guestCount} Guests</p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-emerald-600/20 to-emerald-800/20 border-2 border-emerald-500/30 rounded-xl hover:border-emerald-400/50 transition-all group">
                        <div className="p-2 bg-emerald-500/20 rounded-lg w-fit mb-3 border border-emerald-400/30">
                          <DollarSign className="w-6 h-6 text-emerald-400" />
                        </div>
                        <p className="text-xs text-gray-500 font-bold uppercase">Budget</p>
                        <p className="text-base font-bold text-gray-100 mt-1">{selectedLead.budget}</p>
                      </div>
                    </div>
                  </div>

                  {/* Requirements */}
                  <div>
                    <h3 className="text-sm font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-4 uppercase tracking-wider">Requirements</h3>
                    <div className="p-5 bg-black/60 border-2 border-gray-800 rounded-xl">
                      <p className="text-sm text-gray-300 leading-relaxed font-medium">{selectedLead.requirements}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-6 border-t-2 border-gray-800">
                    <button className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-xl hover:from-purple-700 hover:to-cyan-700 transition-all shadow-2xl shadow-purple-500/40 font-black text-base hover:scale-105">
                      ACCEPT LEAD
                    </button>
                    <button className="px-6 py-4 border-2 border-gray-700 bg-black/40 rounded-xl hover:bg-gray-800/60 hover:border-purple-500/50 transition-all text-gray-200 font-black">
                      CONTACT
                    </button>
                    <button className="px-6 py-4 border-2 border-rose-500/50 bg-rose-600/10 text-rose-400 rounded-xl hover:bg-rose-600/20 hover:border-rose-400 transition-all font-black">
                      REJECT
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-gray-900/90 via-black to-gray-900/80 backdrop-blur-2xl rounded-2xl shadow-2xl border-2 border-gray-800 h-[calc(100vh-200px)] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-cyan-600/5"></div>
                <div className="text-center relative z-10">
                  <div className="mb-6 relative">
                    <div className="absolute inset-0 bg-purple-600/20 blur-3xl rounded-full"></div>
                    <Star className="w-20 h-20 text-gray-700 mx-auto relative animate-pulse" />
                  </div>
                  <h3 className="text-2xl font-black text-gray-300 mb-3">Select a Lead</h3>
                  <p className="text-gray-500 font-medium">Choose a lead from the list to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #a855f7, #06b6d4);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #9333ea, #0891b2);
        }
      `}</style>
    </div>
  );
};

export default EventManagerLeads;