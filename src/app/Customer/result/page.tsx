"use client";
import React, { useState } from 'react';
import { useRouter } from "next/navigation";
import { Star, MapPin, Users, Briefcase, ArrowRight, Filter, Calendar, DollarSign, Award, Check } from 'lucide-react';

interface Manager {
  id: string;
  name: string;
  tagline: string;
  rating: number;
  reviews: number;
  location: string;
  experience: string;
  eventsCompleted: number;
  specialties: string[];
  pricing: string;
  image: string;
  verified: boolean;
  featured: boolean;
  responseTime: string;
}

const EventManagerResults = () => {
  const router = useRouter();
  const [sortBy, setSortBy] = useState('recommended');
  const [filterPrice, setFilterPrice] = useState('all');
  
  // Mock customer intake data
  const customerEvent = {
    type: 'Wedding',
    date: 'March 2026',
    guests: 200,
    budget: '₹10-15 Lakhs'
  };

  // Mock event managers data
  const managers: Manager[] = [
    {
      id: '1',
      name: 'Priya Sharma Events',
      tagline: 'Creating Timeless Memories',
      rating: 4.9,
      reviews: 127,
      location: 'Mumbai, Maharashtra',
      experience: '8 years',
      eventsCompleted: 250,
      specialties: ['Weddings', 'Destination Events', 'Luxury Planning'],
      pricing: '₹2-5 Lakhs',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400',
      verified: true,
      featured: true,
      responseTime: '2 hours'
    },
    {
      id: '2',
      name: 'Elite Celebrations Co.',
      tagline: 'Your Vision, Our Expertise',
      rating: 4.8,
      reviews: 89,
      location: 'Delhi NCR',
      experience: '6 years',
      eventsCompleted: 180,
      specialties: ['Corporate Events', 'Weddings', 'Theme Parties'],
      pricing: '₹1.5-4 Lakhs',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400',
      verified: true,
      featured: false,
      responseTime: '4 hours'
    },
    {
      id: '3',
      name: 'Dreamscape Events',
      tagline: 'Making Dreams Come True',
      rating: 4.7,
      reviews: 156,
      location: 'Bangalore, Karnataka',
      experience: '10 years',
      eventsCompleted: 320,
      specialties: ['Destination Weddings', 'Sangeet', 'Reception'],
      pricing: '₹3-6 Lakhs',
      image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400',
      verified: true,
      featured: false,
      responseTime: '3 hours'
    },
    {
      id: '4',
      name: 'Royal Affairs Planning',
      tagline: 'Luxury Redefined',
      rating: 4.9,
      reviews: 98,
      location: 'Jaipur, Rajasthan',
      experience: '7 years',
      eventsCompleted: 210,
      specialties: ['Royal Weddings', 'Heritage Venues', 'Luxury Events'],
      pricing: '₹4-8 Lakhs',
      image: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=400',
      verified: true,
      featured: false,
      responseTime: '1 hour'
    },
    {
      id: '5',
      name: 'Moments & Milestones',
      tagline: 'Crafting Perfect Celebrations',
      rating: 4.6,
      reviews: 73,
      location: 'Pune, Maharashtra',
      experience: '5 years',
      eventsCompleted: 145,
      specialties: ['Intimate Weddings', 'Pre-Wedding', 'Budget Planning'],
      pricing: '₹1-3 Lakhs',
      image: 'https://images.unsplash.com/photo-1530023367847-a683933f4172?w=400',
      verified: true,
      featured: false,
      responseTime: '5 hours'
    }
  ];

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
      {/* Animated background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl top-20 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-pink-500/20 rounded-full blur-3xl bottom-20 -right-48 animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <button className="text-gray-400 hover:text-white mb-4 flex items-center gap-2 transition-colors">
            ← Back to intake form
          </button>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
            Perfect Matches for Your Event
          </h1>
          
          {/* Event Details Summary */}
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
            <p className="text-gray-300 mb-4">Based on your requirements:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-3">
                <Calendar className="text-purple-400 w-5 h-5" />
                <div>
                  <p className="text-xs text-gray-400">Event Type</p>
                  <p className="text-white font-semibold">{customerEvent.type}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="text-pink-400 w-5 h-5" />
                <div>
                  <p className="text-xs text-gray-400">Date</p>
                  <p className="text-white font-semibold">{customerEvent.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="text-blue-400 w-5 h-5" />
                <div>
                  <p className="text-xs text-gray-400">Guests</p>
                  <p className="text-white font-semibold">{customerEvent.guests}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <DollarSign className="text-green-400 w-5 h-5" />
                <div>
                  <p className="text-xs text-gray-400">Budget</p>
                  <p className="text-white font-semibold">{customerEvent.budget}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters & Sort */}
        {/* <div className="flex flex-wrap gap-4 mb-6">
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="recommended">Recommended</option>
            <option value="rating">Highest Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>

          <select 
            value={filterPrice}
            onChange={(e) => setFilterPrice(e.target.value)}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="all">All Budgets</option>
            <option value="budget">Budget Friendly</option>
            <option value="mid">Mid Range</option>
            <option value="luxury">Luxury</option>
          </select>

          <button className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl px-4 py-2 text-white hover:bg-white/20 transition-all flex items-center gap-2">
            <Filter className="w-4 h-4" />
            More Filters
          </button>
        </div> */}

        {/* Results Count */}
        <p className="text-gray-400 mb-6">Showing {managers.length} event managers</p>

        {/* Manager Cards Grid */}
        <div className="space-y-6">
          {managers.map((manager, idx) => (
            <div 
              key={manager.id}
              className="group bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {manager.featured && (
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-1 text-white text-sm font-semibold flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  Featured Manager
                </div>
              )}
              
              <div className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Image */}
                  <div className="relative w-full md:w-64 h-48 rounded-xl overflow-hidden flex-shrink-0">
                    <img 
                      src={manager.image} 
                      alt={manager.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {manager.verified && (
                      <div className="absolute top-3 right-3 bg-green-500 rounded-full p-1.5">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">
                          {manager.name}
                        </h3>
                        <p className="text-gray-400 italic">{manager.tagline}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 mb-1">
                          <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                          <span className="text-white font-bold text-lg">{manager.rating}</span>
                        </div>
                        <p className="text-gray-400 text-sm">({manager.reviews} reviews)</p>
                      </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-purple-400" />
                        <span className="text-gray-300 text-sm">{manager.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-pink-400" />
                        <span className="text-gray-300 text-sm">{manager.experience}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-blue-400" />
                        <span className="text-gray-300 text-sm">{manager.eventsCompleted} events</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-green-400" />
                        <span className="text-gray-300 text-sm">{manager.pricing}</span>
                      </div>
                    </div>

                    {/* Specialties Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {manager.specialties.map((specialty, i) => (
                        <span 
                          key={i}
                          className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs font-medium border border-purple-500/30"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>

                    {/* Response Time */}
                    <p className="text-gray-400 text-sm mb-4">
                      ⚡ Typically responds in {manager.responseTime}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <button onClick={() => router.push("/Managers/Profile")} className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2 group/btn">
                        View Profile & Book
                        <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                      <button className="bg-white/10 backdrop-blur-lg border border-white/20 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/20 transition-all">
                        Message
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Browse Vendors CTA */}
        <div className="mt-12 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-2xl border border-white/10 p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">
            Want to Plan Yourself?
          </h3>
          <p className="text-gray-300 mb-6">
            Browse our marketplace and book individual vendors directly
          </p>
          <button className="bg-white text-purple-900 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all inline-flex items-center gap-2">
            Browse Vendors
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventManagerResults;