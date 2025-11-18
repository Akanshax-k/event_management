"use client";
import React, { useState } from 'react';
import { useRouter } from "next/navigation";
import { Calendar, DollarSign, TrendingUp, Users, Package, Clock, CheckCircle, AlertCircle, Eye, MessageCircle, Star } from 'lucide-react';

interface Booking {
  id: string;
  eventName: string;
  eventType: string;
  customerName: string;
  eventDate: string;
  location: string;
  amount: number;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  source: 'direct' | 'manager';
  managerName?: string;
  paymentStatus: 'paid' | 'pending' | 'escrow';
  daysUntil: number;
}

interface Stats {
  totalBookings: number;
  activeBookings: number;
  totalEarnings: number;
  pendingPayments: number;
  completionRate: number;
  avgRating: number;
}

const VendorDashboard: React.FC = () => {
  
  const router = useRouter();

  const [stats] = useState<Stats>({
    totalBookings: 45,
    activeBookings: 12,
    totalEarnings: 1850000,
    pendingPayments: 285000,
    completionRate: 96,
    avgRating: 4.8
  });

  const [bookings] = useState<Booking[]>([
    {
      id: '1',
      eventName: 'Sharma Wedding',
      eventType: 'Wedding Photography',
      customerName: 'Priya Sharma',
      eventDate: '2025-11-15',
      location: 'Mumbai, Maharashtra',
      amount: 75000,
      status: 'confirmed',
      source: 'manager',
      managerName: 'Riya Events & Co.',
      paymentStatus: 'escrow',
      daysUntil: 42
    },
    {
      id: '2',
      eventName: 'Tech Summit 2025',
      eventType: 'Event Photography',
      customerName: 'TechCorp India',
      eventDate: '2025-10-28',
      location: 'Bangalore, Karnataka',
      amount: 50000,
      status: 'confirmed',
      source: 'direct',
      paymentStatus: 'escrow',
      daysUntil: 24
    },
    {
      id: '3',
      eventName: 'Birthday Celebration',
      eventType: 'Photography Package',
      customerName: 'Anita Patel',
      eventDate: '2025-10-20',
      location: 'Delhi, NCR',
      amount: 25000,
      status: 'pending',
      source: 'direct',
      paymentStatus: 'pending',
      daysUntil: 16
    },
    {
      id: '4',
      eventName: 'Kapoor Wedding',
      eventType: 'Premium Photography',
      customerName: 'Rajesh Kapoor',
      eventDate: '2025-12-05',
      location: 'Jaipur, Rajasthan',
      amount: 95000,
      status: 'confirmed',
      source: 'manager',
      managerName: 'Dream Events',
      paymentStatus: 'escrow',
      daysUntil: 62
    },
    {
      id: '5',
      eventName: 'Corporate Gala',
      eventType: 'Event Coverage',
      customerName: 'Fashion House',
      eventDate: '2025-09-30',
      location: 'Mumbai, Maharashtra',
      amount: 60000,
      status: 'completed',
      source: 'manager',
      managerName: 'Elite Events',
      paymentStatus: 'paid',
      daysUntil: -4
    }
  ]);

  const [recentActivities] = useState([
    { id: 1, type: 'booking', message: 'New booking request from Priya Sharma', time: '2 hours ago' },
    { id: 2, type: 'payment', message: 'Payment received for Kapoor Wedding - ₹95,000', time: '5 hours ago' },
    { id: 3, type: 'review', message: 'New 5-star review from TechCorp India', time: '1 day ago' },
    { id: 4, type: 'message', message: 'Message from Riya Events & Co.', time: '1 day ago' }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30';
      case 'confirmed': return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
      case 'completed': return 'bg-green-500/10 text-green-400 border-green-500/30';
      case 'cancelled': return 'bg-red-500/10 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/30';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return 'text-green-400';
      case 'pending': return 'text-yellow-400';
      case 'escrow': return 'text-blue-400';
      default: return 'text-gray-400';
    }
  };

  const getSourceBadge = (source: string, managerName?: string) => {
    if (source === 'manager') {
      return (
        <div className="text-xs text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full font-semibold border border-purple-500/30 backdrop-blur-sm">
          Via {managerName}
        </div>
      );
    }
    return (
      <div className="text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full font-semibold border border-emerald-500/30 backdrop-blur-sm">
        Direct Booking
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-black">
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

      <div className="bg-gradient-to-r from-gray-900 via-black to-gray-900 border-b border-gray-800 sticky top-0 z-50 backdrop-blur-xl bg-opacity-80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-2">
                Vendor Dashboard
              </h1>
              <p className="text-gray-400 text-sm font-medium">Transform events into unforgettable experiences</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => router.push("/Vendor/Payment")} className="px-5 py-2.5 bg-gray-800/50 border border-gray-700 rounded-xl hover:bg-gray-700/50 transition-all text-gray-300 font-semibold backdrop-blur-sm hover:scale-105 transform duration-200">
                <span className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Payment
                </span>
              </button>
              <button className="px-5 py-2.5 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white rounded-xl hover:from-purple-500 hover:via-pink-500 hover:to-blue-500 transition-all shadow-lg shadow-purple-500/30 font-semibold hover:scale-105 transform duration-200">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Calendar
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 shadow-2xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 transform backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl shadow-lg shadow-purple-500/30">
                <Package className="w-7 h-7 text-white" />
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span className="text-xs font-bold text-green-400 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">+18%</span>
              </div>
            </div>
            <h3 className="text-gray-400 text-sm font-semibold mb-2 uppercase tracking-wider">Total Bookings</h3>
            <p className="text-4xl font-black text-white mb-2">{stats.totalBookings}</p>
            <p className="text-sm text-gray-400"><span className="text-purple-400 font-semibold">{stats.activeBookings}</span> currently active</p>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 shadow-2xl border border-gray-700/50 hover:border-pink-500/50 transition-all duration-300 hover:scale-105 transform backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-pink-600 to-pink-800 rounded-2xl shadow-lg shadow-pink-500/30">
                <DollarSign className="w-7 h-7 text-white" />
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <span className="text-xs font-bold text-green-400 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">+12%</span>
              </div>
            </div>
            <h3 className="text-gray-400 text-sm font-semibold mb-2 uppercase tracking-wider">Total Earnings</h3>
            <p className="text-4xl font-black text-white mb-2">₹{(stats.totalEarnings / 100000).toFixed(1)}L</p>
            <p className="text-sm text-gray-400"><span className="text-pink-400 font-semibold">₹{(stats.pendingPayments / 1000).toFixed(0)}K</span> pending release</p>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 shadow-2xl border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 transform backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg shadow-blue-500/30">
                <Star className="w-7 h-7 text-white fill-white" />
              </div>
              <span className="text-xs font-bold text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">Excellent</span>
            </div>
            <h3 className="text-gray-400 text-sm font-semibold mb-2 uppercase tracking-wider">Success Rate</h3>
            <p className="text-4xl font-black text-white mb-2">{stats.completionRate}%</p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span><span className="text-blue-400 font-semibold">{stats.avgRating}</span> average rating</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl border border-gray-700/50 overflow-hidden backdrop-blur-xl">
              <div className="px-6 py-5 border-b border-gray-700/50 bg-gradient-to-r from-purple-900/30 via-pink-900/30 to-blue-900/30 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-white">Event Bookings</h2>
                    <p className="text-sm text-gray-400 mt-1">Manage and track your events</p>
                  </div>
                  <button className="text-purple-400 hover:text-purple-300 font-semibold text-sm flex items-center gap-2 bg-purple-500/10 px-4 py-2 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all">
                    View All
                    <TrendingUp className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="divide-y divide-gray-700/30">
                {bookings.map((booking) => (
                  <div key={booking.id} className="p-6 hover:bg-gray-800/30 transition-all duration-200 group">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">{booking.eventName}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-sm ${getStatusColor(booking.status)}`}>
                            {booking.status.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-gray-400 text-sm mb-3 font-medium">{booking.eventType}</p>
                        {getSourceBadge(booking.source, booking.managerName)}
                      </div>
                      <button className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-500 hover:to-pink-500 transition-all text-sm font-bold flex items-center gap-2 shadow-lg shadow-purple-500/20 hover:scale-105 transform duration-200">
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                    </div>

                    <div className="grid grid-cols-5 gap-4 mb-3">
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-gray-700/30 rounded-lg">
                          <Users className="w-4 h-4 text-purple-400" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Client</p>
                          <p className="text-sm font-bold text-gray-200">{booking.customerName}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-gray-700/30 rounded-lg">
                          <Calendar className="w-4 h-4 text-pink-400" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Date</p>
                          <p className="text-sm font-bold text-gray-200">{new Date(booking.eventDate).toLocaleDateString('en-IN')}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-gray-700/30 rounded-lg">
                          <DollarSign className="w-4 h-4 text-green-400" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Amount</p>
                          <p className="text-sm font-bold text-green-400">₹{(booking.amount / 1000).toFixed(0)}K</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-gray-700/30 rounded-lg">
                          <Clock className="w-4 h-4 text-blue-400" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Timeline</p>
                          <p className="text-sm font-bold text-gray-200">{booking.daysUntil > 0 ? `${booking.daysUntil}d` : 'Done'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-gray-700/30 rounded-lg">
                          <CheckCircle className={`w-4 h-4 ${getPaymentStatusColor(booking.paymentStatus)}`} />
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Payment</p>
                          <p className={`text-sm font-bold ${getPaymentStatusColor(booking.paymentStatus)}`}>
                            {booking.paymentStatus.charAt(0).toUpperCase() + booking.paymentStatus.slice(1)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {booking.status === 'pending' && (
                      <div className="flex gap-3 mt-4 pt-4 border-t border-gray-700/30">
                        <button className="flex-1 px-5 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-500 hover:to-emerald-500 transition-all text-sm font-bold shadow-lg shadow-green-500/20 hover:scale-105 transform duration-200">
                          Accept Booking
                        </button>
                        <button className="flex-1 px-5 py-2.5 border-2 border-red-500/30 text-red-400 rounded-xl hover:bg-red-500/10 hover:border-red-500/50 transition-all text-sm font-bold">
                          Decline
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl border border-gray-700/50 overflow-hidden mb-6 backdrop-blur-xl">
              <div className="px-6 py-5 border-b border-gray-700/50 bg-gradient-to-r from-purple-900/30 via-pink-900/30 to-blue-900/30">
                <h2 className="text-lg font-black text-white">Recent Activity</h2>
                <p className="text-xs text-gray-400 mt-1">Latest updates</p>
              </div>
              <div className="p-4 space-y-3">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 p-3 bg-gray-800/30 rounded-xl hover:bg-gray-700/30 transition-all duration-200 border border-gray-700/20 hover:border-gray-600/40 group cursor-pointer">
                    <div className={`p-2 rounded-xl shadow-lg ${
                      activity.type === 'booking' ? 'bg-gradient-to-br from-blue-600 to-blue-700 shadow-blue-500/20' :
                      activity.type === 'payment' ? 'bg-gradient-to-br from-green-600 to-green-700 shadow-green-500/20' :
                      activity.type === 'review' ? 'bg-gradient-to-br from-yellow-600 to-yellow-700 shadow-yellow-500/20' : 'bg-gradient-to-br from-purple-600 to-purple-700 shadow-purple-500/20'
                    }`}>
                      {activity.type === 'booking' && <Calendar className="w-4 h-4 text-white" />}
                      {activity.type === 'payment' && <DollarSign className="w-4 h-4 text-white" />}
                      {activity.type === 'review' && <Star className="w-4 h-4 text-white" />}
                      {activity.type === 'message' && <MessageCircle className="w-4 h-4 text-white" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-200 font-semibold group-hover:text-white transition-colors">{activity.message}</p>
                      <p className="text-xs text-gray-500 mt-1 font-medium">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-2xl shadow-2xl p-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-black">This Month</h3>
                  <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                </div>
                
                <div className="space-y-5">
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                    <p className="text-purple-100 text-xs mb-2 font-semibold uppercase tracking-wider">New Bookings</p>
                    <p className="text-4xl font-black">8</p>
                    <div className="flex items-center gap-1 mt-2">
                      <TrendingUp className="w-3 h-3 text-green-300" />
                      <span className="text-xs font-bold text-green-300">+23% from last month</span>
                    </div>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                    <p className="text-purple-100 text-xs mb-2 font-semibold uppercase tracking-wider">Revenue Generated</p>
                    <p className="text-4xl font-black">₹3.2L</p>
                    <div className="flex items-center gap-1 mt-2">
                      <TrendingUp className="w-3 h-3 text-green-300" />
                      <span className="text-xs font-bold text-green-300">+15% growth</span>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-white/20">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-purple-100 text-xs font-semibold uppercase tracking-wider">Performance Score</p>
                      <span className="text-xl font-black">85%</span>
                    </div>
                    <div className="relative">
                      <div className="flex-1 bg-white/20 rounded-full h-2.5 overflow-hidden backdrop-blur-sm">
                        <div className="bg-gradient-to-r from-green-400 to-emerald-400 h-full rounded-full shadow-lg shadow-green-400/50 transition-all duration-1000" style={{ width: '85%' }}></div>
                      </div>
                    </div>
                    <p className="text-xs text-purple-100 mt-2 font-medium">Outstanding performance!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;