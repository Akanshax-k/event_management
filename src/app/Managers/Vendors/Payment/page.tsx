"use client";
import React, { useState } from 'react';
import { DollarSign, TrendingUp, Clock, CheckCircle, Download, Filter, Calendar, CreditCard, ArrowUpRight, ArrowDownRight, AlertCircle, Eye, Sparkles, Zap, TrendingDown } from 'lucide-react';

interface Transaction {
  id: string;
  eventName: string;
  customerName: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'escrow' | 'failed';
  paymentMethod: string;
  transactionId: string;
  eventDate: string;
}

interface PaymentStats {
  totalEarnings: number;
  pendingAmount: number;
  escrowAmount: number;
  thisMonth: number;
  lastMonth: number;
  avgTransactionValue: number;
}

const VendorPayments: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [showModal, setShowModal] = useState(false);

  const [stats] = useState<PaymentStats>({
    totalEarnings: 1850000,
    pendingAmount: 125000,
    escrowAmount: 285000,
    thisMonth: 425000,
    lastMonth: 380000,
    avgTransactionValue: 41111
  });

  const [transactions] = useState<Transaction[]>([
    {
      id: '1',
      eventName: 'Sharma Wedding',
      customerName: 'Priya Sharma',
      amount: 75000,
      date: '2025-09-25',
      status: 'completed',
      paymentMethod: 'Bank Transfer',
      transactionId: 'TXN2025092501',
      eventDate: '2025-09-20'
    },
    {
      id: '2',
      eventName: 'Tech Summit 2025',
      customerName: 'TechCorp India',
      amount: 50000,
      date: '2025-10-15',
      status: 'escrow',
      paymentMethod: 'Escrow',
      transactionId: 'TXN2025101501',
      eventDate: '2025-10-28'
    },
    {
      id: '3',
      eventName: 'Birthday Celebration',
      customerName: 'Anita Patel',
      amount: 25000,
      date: '2025-10-05',
      status: 'pending',
      paymentMethod: 'UPI',
      transactionId: 'TXN2025100501',
      eventDate: '2025-10-20'
    },
    {
      id: '4',
      eventName: 'Kapoor Wedding',
      customerName: 'Rajesh Kapoor',
      amount: 95000,
      date: '2025-09-18',
      status: 'completed',
      paymentMethod: 'Bank Transfer',
      transactionId: 'TXN2025091801',
      eventDate: '2025-09-15'
    },
    {
      id: '5',
      eventName: 'Corporate Gala',
      customerName: 'Fashion House',
      amount: 60000,
      date: '2025-09-30',
      status: 'completed',
      paymentMethod: 'NEFT',
      transactionId: 'TXN2025093001',
      eventDate: '2025-09-28'
    },
    {
      id: '6',
      eventName: 'Anniversary Party',
      customerName: 'Mehta Family',
      amount: 35000,
      date: '2025-10-10',
      status: 'escrow',
      paymentMethod: 'Escrow',
      transactionId: 'TXN2025101001',
      eventDate: '2025-11-05'
    },
    {
      id: '7',
      eventName: 'Product Launch',
      customerName: 'StartUp Inc',
      amount: 45000,
      date: '2025-08-20',
      status: 'completed',
      paymentMethod: 'Bank Transfer',
      transactionId: 'TXN2025082001',
      eventDate: '2025-08-18'
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'pending': return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'escrow': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'failed': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'escrow': return <AlertCircle className="w-4 h-4" />;
      case 'failed': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const filteredTransactions = selectedFilter === 'all' 
    ? transactions 
    : transactions.filter(t => t.status === selectedFilter);

  const monthGrowth = ((stats.thisMonth - stats.lastMonth) / stats.lastMonth * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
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
      <div className="relative bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/50 sticky top-0 z-10 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                    Payments
                  </h1>
                  <p className="text-slate-400 mt-1">Track your earnings and payment history</p>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:bg-slate-700/50 transition-all text-slate-300 font-medium flex items-center gap-2 hover:scale-105 transform duration-200">
                <Download className="w-4 h-4" />
                Export
              </button>
              <button className="px-6 py-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white rounded-xl hover:shadow-2xl hover:shadow-emerald-500/30 transition-all font-semibold flex items-center gap-2 hover:scale-105 transform duration-200">
                <Zap className="w-4 h-4" />
                Withdraw Funds
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="relative group bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-emerald-500/20 hover:border-emerald-500/40 transition-all hover:scale-105 transform duration-300 shadow-xl hover:shadow-emerald-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl ring-1 ring-emerald-500/30">
                  <DollarSign className="w-6 h-6 text-emerald-400" />
                </div>
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">Total</span>
              </div>
              <h3 className="text-slate-400 text-sm font-medium mb-1">Total Earnings</h3>
              <p className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-2">₹{(stats.totalEarnings / 100000).toFixed(2)}L</p>
              <p className="text-xs text-slate-500">Lifetime earnings</p>
            </div>
          </div>

          <div className="relative group bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/20 hover:border-blue-500/40 transition-all hover:scale-105 transform duration-300 shadow-xl hover:shadow-blue-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl ring-1 ring-blue-500/30">
                  <Clock className="w-6 h-6 text-blue-400" />
                </div>
                <span className="text-xs font-semibold text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">Escrow</span>
              </div>
              <h3 className="text-slate-400 text-sm font-medium mb-1">In Escrow</h3>
              <p className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">₹{(stats.escrowAmount / 1000).toFixed(0)}K</p>
              <p className="text-xs text-slate-500">Secured amount</p>
            </div>
          </div>

          <div className="relative group bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-amber-500/20 hover:border-amber-500/40 transition-all hover:scale-105 transform duration-300 shadow-xl hover:shadow-amber-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-xl ring-1 ring-amber-500/30">
                  <AlertCircle className="w-6 h-6 text-amber-400" />
                </div>
                <span className="text-xs font-semibold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">Pending</span>
              </div>
              <h3 className="text-slate-400 text-sm font-medium mb-1">Pending Amount</h3>
              <p className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent mb-2">₹{(stats.pendingAmount / 1000).toFixed(0)}K</p>
              <p className="text-xs text-slate-500">Awaiting clearance</p>
            </div>
          </div>

          <div className="relative group bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all hover:scale-105 transform duration-300 shadow-xl hover:shadow-purple-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl ring-1 ring-purple-500/30">
                  <TrendingUp className="w-6 h-6 text-purple-400" />
                </div>
                <span className={`text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1 border ${
                  parseFloat(monthGrowth) > 0 
                    ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' 
                    : 'text-red-400 bg-red-500/10 border-red-500/20'
                }`}>
                  {parseFloat(monthGrowth) > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {monthGrowth}%
                </span>
              </div>
              <h3 className="text-slate-400 text-sm font-medium mb-1">This Month</h3>
              <p className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">₹{(stats.thisMonth / 1000).toFixed(0)}K</p>
              <p className="text-xs text-slate-500">vs ₹{(stats.lastMonth / 1000).toFixed(0)}K last month</p>
            </div>
          </div>
        </div>

        {/* Earnings Chart Card */}
        {/* <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-700/50 p-6 mb-8"> */}
          {/* <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-100">Earnings Overview</h2>
              <p className="text-sm text-slate-400 mt-1">Monthly revenue breakdown</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 text-sm font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl hover:bg-emerald-500/20 transition-all">
                Last 6 Months
              </button>
              <button className="px-4 py-2 text-sm font-medium text-slate-400 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:bg-slate-700/50 transition-all">
                This Year
              </button>
            </div>
          </div> */}
          
          {/* Enhanced Bar Chart */}
          {/* <div className="grid grid-cols-6 gap-4 items-end h-64">
            {[65, 85, 70, 90, 75, 95].map((height, idx) => (
              <div key={idx} className="flex flex-col items-center group">
                <div 
                  className="w-full bg-gradient-to-t from-emerald-500 via-teal-500 to-cyan-400 rounded-t-xl hover:from-emerald-400 hover:to-cyan-300 transition-all cursor-pointer relative shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40" 
                  style={{ height: `${height}%` }}
                >
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800/95 backdrop-blur-sm text-emerald-400 px-3 py-2 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap border border-emerald-500/30 shadow-xl">
                    ₹{(height * 5000).toLocaleString()}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-white/0 to-white/10 rounded-t-xl"></div>
                </div>
                <p className="text-xs text-slate-400 mt-3 font-semibold">
                  {['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'][idx]}
                </p>
              </div>
            ))}
          </div> */}
        {/* </div> */}

        {/* Transactions */}
        <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-700/50 overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-700/50 bg-gradient-to-r from-slate-800/80 to-slate-900/80">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-slate-100">Transaction History</h2>
                <p className="text-sm text-slate-400 mt-1">View all your payment transactions</p>
              </div>
              <button className="p-2 hover:bg-slate-700/50 rounded-xl transition-all border border-slate-700/50">
                <Filter className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            {/* Status Filters */}
            <div className="flex gap-2 flex-wrap">
              {['all', 'completed', 'escrow', 'pending'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all hover:scale-105 transform duration-200 ${
                    selectedFilter === filter
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30'
                      : 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 border border-slate-700/50'
                  }`}
                >
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                  <span className="ml-1 opacity-75">
                    ({filter === 'all' ? transactions.length : transactions.filter(t => t.status === filter).length})
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Transactions Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-800/50 border-b border-slate-700/50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Event Details
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Transaction ID
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-slate-800/30 transition-all group">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-slate-200 group-hover:text-emerald-400 transition-colors">{transaction.eventName}</p>
                        <p className="text-sm text-slate-400">{transaction.customerName}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-mono text-slate-300">{transaction.transactionId}</p>
                      <p className="text-xs text-slate-500">{transaction.paymentMethod}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-300">{new Date(transaction.date).toLocaleDateString('en-IN')}</p>
                      <p className="text-xs text-slate-500">Event: {new Date(transaction.eventDate).toLocaleDateString('en-IN')}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-lg font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">₹{transaction.amount.toLocaleString()}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(transaction.status)}`}>
                        {getStatusIcon(transaction.status)}
                        {transaction.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => {
                          setSelectedTransaction(transaction);
                          setShowModal(true);
                        }}
                        className="px-3 py-1 text-emerald-400 hover:bg-emerald-500/10 border border-emerald-500/30 rounded-lg transition-all text-sm font-medium flex items-center gap-1 hover:scale-105 transform duration-200"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {filteredTransactions.length === 0 && (
            <div className="p-12 text-center">
              <CreditCard className="w-16 h-16 text-slate-700 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-300 mb-2">No Transactions Found</h3>
              <p className="text-slate-500">No transactions match your selected filter</p>
            </div>
          )}
        </div>

        {/* Payment Methods & Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 rounded-2xl shadow-2xl p-6 text-white border border-emerald-400/20">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold">Bank Account</h3>
                <div className="p-2 bg-white/20 backdrop-blur-sm rounded-xl">
                  <CreditCard className="w-6 h-6" />
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-emerald-100 text-sm">Account Holder</p>
                  <p className="text-xl font-bold">Pixel Perfect Studios</p>
                </div>
                <div>
                  <p className="text-emerald-100 text-sm">Account Number</p>
                  <p className="text-lg font-mono">XXXX XXXX 4532</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-emerald-100 text-sm">Bank Name</p>
                    <p className="font-semibold">HDFC Bank</p>
                  </div>
                  <div>
                    <p className="text-emerald-100 text-sm">IFSC Code</p>
                    <p className="font-semibold">HDFC0001234</p>
                  </div>
                </div>
              </div>
              <button className="mt-6 w-full px-4 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl transition-all font-semibold hover:scale-105 transform duration-200 border border-white/20">
                Update Details
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-700/50 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-100">Payment Insights</h3>
              <div className="p-2 bg-emerald-500/10 rounded-xl">
                <TrendingUp className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-xl border border-emerald-500/20 hover:border-emerald-500/40 transition-all">
                <div>
                  <p className="text-sm text-slate-400">Average Transaction</p>
                  <p className="text-xl font-bold text-slate-100">₹{(stats.avgTransactionValue / 1000).toFixed(1)}K</p>
                </div>
                <div className="p-3 bg-emerald-500/10 rounded-xl">
                  <DollarSign className="w-5 h-5 text-emerald-400" />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-xl border border-blue-500/20 hover:border-blue-500/40 transition-all">
                <div>
                  <p className="text-sm text-slate-400">Completed Payments</p>
                  <p className="text-xl font-bold text-slate-100">{transactions.filter(t => t.status === 'completed').length}</p>
                </div>
                <div className="p-3 bg-blue-500/10 rounded-xl">
                  <CheckCircle className="w-5 h-5 text-blue-400" />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-xl border border-amber-500/20 hover:border-amber-500/40 transition-all">
                <div>
                  <p className="text-sm text-slate-400">Processing Time</p>
                  <p className="text-xl font-bold text-slate-100">2-3 Days</p>
                </div>
                <div className="p-3 bg-amber-500/10 rounded-xl">
                  <Clock className="w-5 h-5 text-amber-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction Detail Modal */}
      {showModal && selectedTransaction && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-700/50">
            {/* Modal Header */}
            <div className="relative bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 p-6 text-white overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
              <button
                onClick={() => {
                  setShowModal(false);
                  setSelectedTransaction(null);
                }}
                className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all hover:rotate-90 transform duration-300 z-10"
              >
                <Download className="w-5 h-5 text-white rotate-180" />
              </button>
              <div className="relative flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-5 h-5" />
                    <h2 className="text-2xl font-bold">Transaction Details</h2>
                  </div>
                  <p className="text-emerald-100 font-mono text-sm">{selectedTransaction.transactionId}</p>
                </div>
                <div className="text-right">
                  <p className="text-emerald-100 text-sm mb-1">Amount</p>
                  <p className="text-3xl font-bold">₹{selectedTransaction.amount.toLocaleString()}</p>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Status Banner */}
              <div className={`mb-6 p-4 rounded-xl border-2 ${getStatusColor(selectedTransaction.status)} backdrop-blur-sm`}>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-800/50 rounded-lg">
                    {getStatusIcon(selectedTransaction.status)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-slate-400">Payment Status</p>
                    <p className="text-lg font-bold">{selectedTransaction.status.toUpperCase()}</p>
                  </div>
                </div>
              </div>

              {/* Event Details */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-wide flex items-center gap-2">
                  <div className="w-1 h-4 bg-gradient-to-b from-emerald-500 to-teal-500 rounded-full"></div>
                  Event Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-emerald-500/30 transition-all">
                    <p className="text-xs text-slate-500 mb-1">Event Name</p>
                    <p className="text-sm font-semibold text-slate-200">{selectedTransaction.eventName}</p>
                  </div>
                  <div className="p-4 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-emerald-500/30 transition-all">
                    <p className="text-xs text-slate-500 mb-1">Client Name</p>
                    <p className="text-sm font-semibold text-slate-200">{selectedTransaction.customerName}</p>
                  </div>
                  <div className="p-4 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-emerald-500/30 transition-all">
                    <Calendar className="w-4 h-4 text-emerald-400 mb-2" />
                    <p className="text-xs text-slate-500 mb-1">Event Date</p>
                    <p className="text-sm font-semibold text-slate-200">{new Date(selectedTransaction.eventDate).toLocaleDateString('en-IN')}</p>
                  </div>
                  <div className="p-4 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-emerald-500/30 transition-all">
                    <Calendar className="w-4 h-4 text-blue-400 mb-2" />
                    <p className="text-xs text-slate-500 mb-1">Payment Date</p>
                    <p className="text-sm font-semibold text-slate-200">{new Date(selectedTransaction.date).toLocaleDateString('en-IN')}</p>
                  </div>
                </div>
              </div>

              {/* Payment Details */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-wide flex items-center gap-2">
                  <div className="w-1 h-4 bg-gradient-to-b from-emerald-500 to-teal-500 rounded-full"></div>
                  Payment Details
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-slate-800/50 to-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/50">
                    <span className="text-slate-400">Payment Method</span>
                    <span className="font-semibold text-slate-200">{selectedTransaction.paymentMethod}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-slate-800/50 to-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/50">
                    <span className="text-slate-400">Transaction ID</span>
                    <span className="font-mono text-sm font-semibold text-slate-200">{selectedTransaction.transactionId}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gradient-to-r from-slate-800/50 to-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-700/50">
                    <span className="text-slate-400">Platform Fee (10%)</span>
                    <span className="font-semibold text-slate-200">₹{(selectedTransaction.amount * 0.1).toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-xl text-white shadow-lg shadow-emerald-500/20">
                    <span className="font-semibold flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Net Amount Received
                    </span>
                    <span className="text-xl font-bold">₹{(selectedTransaction.amount * 0.9).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Escrow Info */}
              {selectedTransaction.status === 'escrow' && (
                <div className="mb-6 p-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/30 rounded-xl backdrop-blur-sm">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-400 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-blue-300 mb-1">Payment in Escrow</h4>
                      <p className="text-sm text-slate-400">
                        This payment is being held securely in escrow. Funds will be released after successful completion of the event on {new Date(selectedTransaction.eventDate).toLocaleDateString('en-IN')}.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3">
                <button className="flex-1 px-4 py-3 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white rounded-xl hover:shadow-2xl hover:shadow-emerald-500/30 transition-all font-semibold flex items-center justify-center gap-2 hover:scale-105 transform duration-200">
                  <Download className="w-4 h-4" />
                  Download Invoice
                </button>
                <button className="px-4 py-3 border-2 border-slate-700/50 bg-slate-800/50 backdrop-blur-sm text-slate-300 rounded-xl hover:bg-slate-700/50 hover:border-slate-600/50 transition-all font-semibold hover:scale-105 transform duration-200">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorPayments;