"use client";
import React, { useState } from 'react';
import { Camera, Star, MapPin, Phone, Mail, Edit2, Save, Award, Briefcase, Clock, DollarSign, Users, CheckCircle, Upload, X, Plus } from 'lucide-react';

interface Service {
  id: string;
  name: string;
  price: string;
  description: string;
}

interface Review {
  id: string;
  clientName: string;
  rating: number;
  comment: string;
  eventType: string;
  date: string;
}

interface GalleryImage {
  id: string;
  url: string;
  caption: string;
}

const VendorProfile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'about' | 'services' | 'gallery' | 'reviews'>('about');

  const [profile, setProfile] = useState({
    businessName: 'Pixel Perfect Studios',
    category: 'Photography & Videography',
    tagline: 'Capturing Your Special Moments',
    about: 'We are a professional photography and videography team with over 8 years of experience in capturing life\'s most precious moments. Our style combines candid photography with artistic composition to create timeless memories.',
    location: 'Mumbai, Maharashtra',
    phone: '+91 98765 43210',
    email: 'contact@pixelperfect.com',
    experience: '8 Years',
    eventsCompleted: 150,
    rating: 4.9,
    reviews: 234,
    responseTime: '2 hours',
    availability: 'Available',
    languages: ['Hindi', 'English', 'Marathi']
  });

  const [services] = useState<Service[]>([
    {
      id: '1',
      name: 'Wedding Photography Package',
      price: '₹40,000 - ₹60,000',
      description: 'Full day coverage, 2 photographers, 500+ edited photos, online gallery'
    },
    {
      id: '2',
      name: 'Pre-Wedding Shoot',
      price: '₹15,000 - ₹25,000',
      description: 'Location shoot, 100+ edited photos, 1 photographer, 4-6 hours'
    },
    {
      id: '3',
      name: 'Candid Photography',
      price: '₹30,000 - ₹50,000',
      description: 'Natural moments capture, 300+ photos, storytelling style'
    },
    {
      id: '4',
      name: 'Videography Package',
      price: '₹50,000 - ₹80,000',
      description: 'Cinematic video, drone coverage, highlight reel, full ceremony recording'
    }
  ]);

  const [gallery] = useState<GalleryImage[]>([
    { id: '1', url: 'https://images.unsplash.com/photo-1519741497674-611481863552', caption: 'Wedding Ceremony' },
    { id: '2', url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a', caption: 'Bride Portrait' },
    { id: '3', url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866', caption: 'Couple Shot' },
    { id: '4', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc', caption: 'Reception' },
    { id: '5', url: 'https://images.unsplash.com/photo-1519167758481-83f29da8c851', caption: 'Decoration Details' },
    { id: '6', url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6', caption: 'Candid Moment' }
  ]);

  const [reviews] = useState<Review[]>([
    {
      id: '1',
      clientName: 'Priya Sharma',
      rating: 5,
      comment: 'Absolutely fantastic work! The team was professional and captured every moment beautifully. Highly recommend!',
      eventType: 'Wedding',
      date: 'Dec 2024'
    },
    {
      id: '2',
      clientName: 'Rajesh Kumar',
      rating: 5,
      comment: 'Best photography service in Mumbai! They understood our vision and delivered beyond expectations.',
      eventType: 'Corporate Event',
      date: 'Nov 2024'
    },
    {
      id: '3',
      clientName: 'Anita Patel',
      rating: 4,
      comment: 'Great service and quality photos. Very professional team. Would book again!',
      eventType: 'Birthday Party',
      date: 'Oct 2024'
    }
  ]);

  const stats = [
    { icon: Briefcase, label: 'Events Completed', value: profile.eventsCompleted, color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
    { icon: Star, label: 'Average Rating', value: profile.rating, color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
    { icon: Users, label: 'Happy Clients', value: profile.reviews, color: 'bg-green-500/20 text-green-400 border-green-500/30' },
    { icon: Clock, label: 'Response Time', value: profile.responseTime, color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Creative dark background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Geometric shapes with glow */}
        <div className="absolute top-20 left-20 w-32 h-32 border border-purple-500 opacity-20 rounded-2xl rotate-12 shadow-lg shadow-purple-500/20"></div>
        <div className="absolute bottom-40 right-32 w-24 h-24 border border-pink-500 opacity-20 rounded-full shadow-lg shadow-pink-500/20"></div>
        <div className="absolute top-1/2 left-1/2 w-20 h-20 border-2 border-cyan-500 opacity-15 rounded-xl rotate-45 shadow-lg shadow-cyan-500/20"></div>
        
        {/* Floating particles with glow */}
        <div className="absolute top-1/4 right-1/3 w-2 h-2 bg-purple-400 opacity-60 rounded-full shadow-lg shadow-purple-400/50"></div>
        <div className="absolute top-1/2 left-1/4 w-1.5 h-1.5 bg-pink-400 opacity-60 rounded-full shadow-lg shadow-pink-400/50"></div>
        <div className="absolute bottom-1/3 right-1/2 w-2 h-2 bg-cyan-400 opacity-60 rounded-full shadow-lg shadow-cyan-400/50"></div>
        <div className="absolute top-3/4 left-1/3 w-1.5 h-1.5 bg-purple-400 opacity-50 rounded-full shadow-lg shadow-purple-400/50"></div>
        
        {/* Gradient orbs */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="bg-gray-900/80 backdrop-blur-md border-b border-gray-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                My Profile
              </h1>
              <p className="text-gray-400 mt-1">Manage your business profile and showcase your work</p>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-lg hover:from-cyan-500 hover:to-purple-500 transition-all shadow-lg shadow-cyan-500/20 font-medium flex items-center gap-2"
            >
              {isEditing ? <><Save className="w-4 h-4" /> Save Changes</> : <><Edit2 className="w-4 h-4" /> Edit Profile</>}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Profile Header Card */}
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-700/50 overflow-hidden mb-8">
          <div className="relative h-48 bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600">
            <div className="absolute inset-0 bg-black/30"></div>
            <div className="absolute -bottom-16 left-8">
              <div className="relative">
                <div className="w-32 h-32 rounded-2xl bg-gray-800 shadow-2xl shadow-cyan-500/20 border-4 border-gray-800 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e"
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                {isEditing && (
                  <button className="absolute bottom-2 right-2 p-2 bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-lg shadow-lg hover:from-cyan-500 hover:to-purple-500">
                    <Camera className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
            {isEditing && (
              <button className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 border border-white/20">
                <Upload className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="pt-20 px-8 pb-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                {isEditing ? (
                  <input
                    type="text"
                    value={profile.businessName}
                    onChange={(e) => setProfile({...profile, businessName: e.target.value})}
                    className="text-3xl font-bold text-white bg-transparent border-b-2 border-cyan-500 focus:border-purple-500 outline-none mb-2 w-full"
                  />
                ) : (
                  <h2 className="text-3xl font-bold text-white mb-2">{profile.businessName}</h2>
                )}
                
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm font-medium border border-cyan-500/30">
                    {profile.category}
                  </span>
                  <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-medium flex items-center gap-1 border border-green-500/30">
                    <CheckCircle className="w-4 h-4" />
                    Verified
                  </span>
                </div>

                {isEditing ? (
                  <input
                    type="text"
                    value={profile.tagline}
                    onChange={(e) => setProfile({...profile, tagline: e.target.value})}
                    className="text-lg text-gray-300 bg-transparent border-b border-cyan-500/50 focus:border-purple-500 outline-none w-full"
                  />
                ) : (
                  <p className="text-lg text-gray-300 mb-4">{profile.tagline}</p>
                )}

                <div className="flex flex-wrap gap-2">
                  {profile.languages.map((lang, idx) => (
                    <span key={idx} className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded text-sm border border-gray-600/50">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="flex items-center gap-1 text-yellow-400 mb-1">
                    <Star className="w-5 h-5 fill-current" />
                    <span className="text-2xl font-bold text-white">{profile.rating}</span>
                  </div>
                  <p className="text-sm text-gray-400">{profile.reviews} reviews</p>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-3 gap-4 p-4 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-xl border border-cyan-500/20">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-cyan-400" />
                <div>
                  <p className="text-xs text-gray-500">Location</p>
                  <p className="text-sm font-medium text-gray-200">{profile.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-cyan-400" />
                <div>
                  <p className="text-xs text-gray-500">Phone</p>
                  <p className="text-sm font-medium text-gray-200">{profile.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-cyan-400" />
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="text-sm font-medium text-gray-200">{profile.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-gray-700/50 hover:border-cyan-500/30 hover:shadow-cyan-500/10 transition-all">
              <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-4 border`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-white">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-t-2xl shadow-2xl border border-b-0 border-gray-700/50">
          <div className="flex border-b border-gray-700/50">
            {(['about', 'services', 'gallery', 'reviews'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-6 py-4 text-sm font-semibold transition-all ${
                  activeTab === tab
                    ? 'text-cyan-400 border-b-2 border-cyan-500 bg-cyan-500/10'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/30'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-b-2xl shadow-2xl border border-t-0 border-gray-700/50 p-8">
          {activeTab === 'about' && (
            <div>
              <h3 className="text-xl font-bold text-white mb-4">About My Business</h3>
              {isEditing ? (
                <textarea
                  value={profile.about}
                  onChange={(e) => setProfile({...profile, about: e.target.value})}
                  className="w-full p-4 bg-gray-900/50 border border-gray-600/50 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-gray-200 outline-none"
                  rows={6}
                />
              ) : (
                <p className="text-gray-300 leading-relaxed mb-8">{profile.about}</p>
              )}

              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-500/20">
                  <Award className="w-8 h-8 text-cyan-400 mb-3" />
                  <h4 className="font-semibold text-white mb-2">Experience</h4>
                  <p className="text-2xl font-bold text-cyan-400">{profile.experience}</p>
                  <p className="text-sm text-gray-400 mt-1">In the industry</p>
                </div>
                <div className="p-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-xl border border-green-500/20">
                  <CheckCircle className="w-8 h-8 text-green-400 mb-3" />
                  <h4 className="font-semibold text-white mb-2">Availability</h4>
                  <p className="text-2xl font-bold text-green-400">{profile.availability}</p>
                  <p className="text-sm text-gray-400 mt-1">For new bookings</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">My Services & Pricing</h3>
                {isEditing && (
                  <button className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-lg hover:from-cyan-500 hover:to-purple-500 transition-all shadow-lg shadow-cyan-500/20 text-sm font-medium flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    Add Service
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map((service) => (
                  <div key={service.id} className="p-6 bg-gray-900/50 border-2 border-gray-700/50 rounded-2xl hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/10 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-white mb-2">{service.name}</h4>
                        <p className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">{service.price}</p>
                      </div>
                      {isEditing && (
                        <button className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors">
                          <Edit2 className="w-4 h-4 text-gray-400" />
                        </button>
                      )}
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">{service.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'gallery' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Portfolio Gallery</h3>
                {isEditing && (
                  <button className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-lg hover:from-cyan-500 hover:to-purple-500 transition-all shadow-lg shadow-cyan-500/20 text-sm font-medium flex items-center gap-2">
                    <Upload className="w-4 h-4" />
                    Upload Photos
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {gallery.map((image) => (
                  <div key={image.id} className="group relative overflow-hidden rounded-xl shadow-2xl hover:shadow-cyan-500/20 transition-all border border-gray-700/50">
                    <img
                      src={`${image.url}?w=400&h=400&fit=crop`}
                      alt={image.caption}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute bottom-0 left-0 right-0 p-4">
                        <p className="text-white font-semibold">{image.caption}</p>
                      </div>
                      {isEditing && (
                        <button className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 shadow-lg">
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-2">Client Reviews</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                    <span className="text-3xl font-bold text-white">{profile.rating}</span>
                  </div>
                  <div>
                    <p className="text-gray-400">Based on {profile.reviews} reviews</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="p-6 bg-gray-900/50 border border-gray-700/50 rounded-xl hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/10 transition-all">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg shadow-cyan-500/20">
                          {review.clientName.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-semibold text-white">{review.clientName}</h4>
                          <p className="text-sm text-gray-400">{review.eventType} • {review.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(review.rating)].map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-300 leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VendorProfile;