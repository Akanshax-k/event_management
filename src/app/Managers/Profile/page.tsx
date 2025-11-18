"use client";

import React, { useState } from 'react';
import { Star, MapPin, Calendar, Users, Award, Heart, Share2, ChevronLeft, ChevronRight, Play, Quote, Camera, Sparkles } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  category: string;
  client: string;
  date: string;
  location: string;
  guests: number;
  budget: string;
  images: string[];
  description: string;
  highlights: string[];
  testimonial?: {
    text: string;
    author: string;
    rating: number;
  };
  featured?: boolean;
}

const EventManagerPortfolio: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = [
    { id: 'all', name: 'All Events', count: 24 },
    { id: 'wedding', name: 'Weddings', count: 12 },
    { id: 'corporate', name: 'Corporate', count: 6 },
    { id: 'social', name: 'Social Events', count: 4 },
    { id: 'destination', name: 'Destination', count: 2 }
  ];

  const [events] = useState<Event[]>([
    {
      id: '1',
      title: 'Royal Rajasthani Wedding',
      category: 'wedding',
      client: 'Sharma & Kapoor Family',
      date: 'December 2024',
      location: 'Jaipur, Rajasthan',
      guests: 800,
      budget: '₹1.2 Crores',
      images: [
        'https://images.unsplash.com/photo-1519741497674-611481863552',
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a',
        'https://images.unsplash.com/photo-1606800052052-a08af7148866'
      ],
      description: 'A magnificent three-day destination wedding celebrating the union of two prestigious families in the heart of Rajasthan.',
      highlights: [
        'Traditional Rajasthani theme with royal decor',
        'Celebrity chef curated multi-cuisine menu',
        'Folk dancers and live music performances',
        'Drone photography and cinematic coverage',
        'Luxury accommodation for 500+ guests'
      ],
      testimonial: {
        text: 'Riya Events made our dream wedding come true! Every detail was perfect, from the grand decorations to the seamless coordination. Highly recommended!',
        author: 'Priya Sharma, Bride',
        rating: 5
      },
      featured: true
    },
    {
      id: '2',
      title: 'Tech Summit 2024',
      category: 'corporate',
      client: 'TechCorp India',
      date: 'November 2024',
      location: 'Bangalore, Karnataka',
      guests: 500,
      budget: '₹45 Lakhs',
      images: [
        'https://images.unsplash.com/photo-1511795409834-ef04bbd61622',
        'https://images.unsplash.com/photo-1540575467063-178a50c2df87',
        'https://images.unsplash.com/photo-1505373877841-8d25f7d46678'
      ],
      description: 'Annual technology conference featuring keynote speakers, networking sessions, and product launches.',
      highlights: [
        'Multi-stage setup with LED screens',
        'Interactive booth installations',
        'Live streaming and hybrid attendance',
        'Professional networking lounge',
        'Award ceremony production'
      ],
      testimonial: {
        text: 'The event was flawlessly executed. The team handled everything from registration to entertainment with utmost professionalism.',
        author: 'Rajesh Kumar, CEO TechCorp',
        rating: 5
      }
    },
    {
      id: '3',
      title: 'Beach Destination Wedding',
      category: 'destination',
      client: 'Mehta Family',
      date: 'October 2024',
      location: 'Goa',
      guests: 250,
      budget: '₹80 Lakhs',
      images: [
        'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3',
        'https://images.unsplash.com/photo-1469371670807-013ccf25f16a',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d'
      ],
      description: 'An intimate beach wedding with sunset ceremonies and tropical vibes.',
      highlights: [
        'Beachfront mandap with floral arrangements',
        'Sunset ceremony timing',
        'Seafood and coastal cuisine',
        'Beach bonfire reception',
        'Guest villa accommodations'
      ],
      featured: true
    },
    {
      id: '4',
      title: 'Diamond Jubilee Celebration',
      category: 'social',
      client: 'Patel Family',
      date: 'September 2024',
      location: 'Ahmedabad, Gujarat',
      guests: 300,
      budget: '₹35 Lakhs',
      images: [
        'https://images.unsplash.com/photo-1530103862676-de8c9debad1d',
        'https://images.unsplash.com/photo-1464207687429-7505649dae38',
        'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3'
      ],
      description: 'A grand celebration of 60 years of togetherness with family and friends.',
      highlights: [
        'Vintage theme decor',
        'Live band and retro music',
        'Photo exhibition of 60 years',
        'Multi-generational group activities',
        'Customized cake and dessert bar'
      ],
      testimonial: {
        text: 'They turned our vision into reality! The vintage theme was executed perfectly and all our guests were amazed.',
        author: 'Amit Patel',
        rating: 5
      }
    },
    {
      id: '5',
      title: 'Product Launch Gala',
      category: 'corporate',
      client: 'Fashion House',
      date: 'August 2024',
      location: 'Mumbai, Maharashtra',
      guests: 400,
      budget: '₹60 Lakhs',
      images: [
        'https://images.unsplash.com/photo-1492684223066-81342ee5ff30',
        'https://images.unsplash.com/photo-1478147427282-58a87a120781',
        'https://images.unsplash.com/photo-1515187029135-18ee286d815b'
      ],
      description: 'High-profile fashion brand product launch with runway show and celebrity presence.',
      highlights: [
        'Professional runway setup',
        'Celebrity guest appearances',
        'Media and influencer coordination',
        'Premium cocktail reception',
        'Gift hamper curation'
      ]
    },
    {
      id: '6',
      title: 'Traditional South Indian Wedding',
      category: 'wedding',
      client: 'Iyer & Rao Family',
      date: 'July 2024',
      location: 'Chennai, Tamil Nadu',
      guests: 600,
      budget: '₹75 Lakhs',
      images: [
        'https://images.unsplash.com/photo-1606800052052-a08af7148866',
        'https://images.unsplash.com/photo-1594623930572-300a3011d9ae',
        'https://images.unsplash.com/photo-1623019870633-338267d55b98'
      ],
      description: 'Traditional Tamil wedding with authentic rituals and cultural performances.',
      highlights: [
        'Traditional banana leaf feast',
        'Classical music and dance performances',
        'Temple-style mandap decor',
        'Traditional photography',
        'Cultural wedding favors'
      ],
      featured: true
    }
  ]);

  const filteredEvents = selectedCategory === 'all' 
    ? events 
    : events.filter(e => e.category === selectedCategory);

  const nextImage = () => {
    if (selectedEvent) {
      setCurrentImageIndex((prev) => 
        prev === selectedEvent.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedEvent) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedEvent.images.length - 1 : prev - 1
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-purple-900 via-pink-800 to-rose-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519167758481-83f29da8c851')] bg-cover bg-center opacity-20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span className="text-sm font-semibold">Award-Winning Event Management</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Creating Unforgettable
              <span className="block bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                Moments & Memories
              </span>
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              With over 250+ successful events and 10 years of excellence, we transform your vision into extraordinary celebrations.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <div className="text-4xl font-bold mb-2">250+</div>
                <div className="text-sm text-gray-200">Events Completed</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <div className="text-4xl font-bold mb-2">4.9</div>
                <div className="text-sm text-gray-200 flex items-center justify-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-300 text-yellow-300" />
                  Rating
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <div className="text-4xl font-bold mb-2">10+</div>
                <div className="text-sm text-gray-200">Years Experience</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                <div className="text-4xl font-bold mb-2">156</div>
                <div className="text-sm text-gray-200">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave SVG */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-20 fill-current text-white">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
          </svg>
        </div>
      </div>

      {/* Portfolio Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Category Filter */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Our Portfolio</h2>
          <p className="text-gray-600 text-center mb-8">Explore our finest work across different event categories</p>
          
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                }`}
              >
                {cat.name}
                <span className="ml-2 text-sm opacity-75">({cat.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => (
            <div
              key={event.id}
              onClick={() => {
                setSelectedEvent(event);
                setCurrentImageIndex(0);
              }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
                {/* Featured Badge */}
                {event.featured && (
                  <div className="absolute top-4 left-4 z-10">
                    <div className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center gap-1 shadow-lg">
                      <Award className="w-4 h-4 text-white" />
                      <span className="text-xs font-bold text-white">Featured</span>
                    </div>
                  </div>
                )}

                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={`${event.images[0]}?w=500&h=600&fit=crop`}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  
                  {/* Play Icon Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="p-4 bg-white/20 backdrop-blur-sm rounded-full">
                      <Camera className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Event Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="mb-3">
                      <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                        {categories.find(c => c.id === event.category)?.name}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors">
                      {event.title}
                    </h3>
                    <div className="flex items-center gap-4 text-white/90 text-sm">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{event.guests} guests</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-4 flex items-center justify-between px-2">
                <div>
                  <p className="text-sm font-semibold text-gray-900">{event.client}</p>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <MapPin className="w-3 h-3" />
                    <span>{event.location}</span>
                  </div>
                </div>
                {event.testimonial && (
                  <div className="flex items-center gap-1">
                    {[...Array(event.testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 overflow-y-auto">
          <div className="min-h-screen px-4 py-8">
            <div className="max-w-6xl mx-auto">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                {/* Close Button */}
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="absolute top-8 right-8 z-20 p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all shadow-lg"
                >
                  <ChevronLeft className="w-6 h-6 text-gray-900" />
                </button>

                {/* Image Gallery */}
                <div className="relative h-[500px] bg-black">
                  <img
                    src={`${selectedEvent.images[currentImageIndex]}?w=1200&h=800&fit=crop`}
                    alt={selectedEvent.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Navigation Arrows */}
                  {selectedEvent.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all shadow-lg"
                      >
                        <ChevronLeft className="w-6 h-6 text-gray-900" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all shadow-lg"
                      >
                        <ChevronRight className="w-6 h-6 text-gray-900" />
                      </button>
                    </>
                  )}

                  {/* Image Counter */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/50 backdrop-blur-sm rounded-full text-white text-sm font-semibold">
                    {currentImageIndex + 1} / {selectedEvent.images.length}
                  </div>

                  {/* Thumbnails */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2 justify-center">
                    {selectedEvent.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                          idx === currentImageIndex ? 'border-white scale-110' : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={`${img}?w=100&h=100&fit=crop`} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  {/* Header */}
                  <div className="mb-8">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="inline-block px-3 py-1 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 text-sm font-semibold rounded-full mb-3">
                          {categories.find(c => c.id === selectedEvent.category)?.name}
                        </div>
                        <h2 className="text-4xl font-bold text-gray-900 mb-2">{selectedEvent.title}</h2>
                        <p className="text-xl text-gray-600">{selectedEvent.client}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                          <Heart className="w-5 h-5 text-gray-700" />
                        </button>
                        <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                          <Share2 className="w-5 h-5 text-gray-700" />
                        </button>
                      </div>
                    </div>

                    {/* Quick Info */}
                    <div className="grid grid-cols-4 gap-4">
                      <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                        <Calendar className="w-5 h-5 text-blue-600 mb-2" />
                        <p className="text-xs text-gray-600 mb-1">Date</p>
                        <p className="text-sm font-bold text-gray-900">{selectedEvent.date}</p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
                        <MapPin className="w-5 h-5 text-purple-600 mb-2" />
                        <p className="text-xs text-gray-600 mb-1">Location</p>
                        <p className="text-sm font-bold text-gray-900">{selectedEvent.location}</p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                        <Users className="w-5 h-5 text-green-600 mb-2" />
                        <p className="text-xs text-gray-600 mb-1">Guests</p>
                        <p className="text-sm font-bold text-gray-900">{selectedEvent.guests}</p>
                      </div>
                      <div className="p-4 bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl">
                        <Award className="w-5 h-5 text-amber-600 mb-2" />
                        <p className="text-xs text-gray-600 mb-1">Budget</p>
                        <p className="text-sm font-bold text-gray-900">{selectedEvent.budget}</p>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">About This Event</h3>
                    <p className="text-gray-700 leading-relaxed">{selectedEvent.description}</p>
                  </div>

                  {/* Highlights */}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Event Highlights</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedEvent.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                          <div className="p-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mt-0.5">
                            <Sparkles className="w-3 h-3 text-white" />
                          </div>
                          <span className="text-sm text-gray-700">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Testimonial */}
                  {selectedEvent.testimonial && (
                    <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 rounded-2xl p-8 border border-purple-100">
                      <Quote className="w-10 h-10 text-purple-400 mb-4" />
                      <p className="text-lg text-gray-800 italic leading-relaxed mb-6">
                        "{selectedEvent.testimonial.text}"
                      </p>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-bold text-gray-900">{selectedEvent.testimonial.author}</p>
                          <p className="text-sm text-gray-600">Client</p>
                        </div>
                        <div className="flex gap-1">
                          {[...Array(selectedEvent.testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventManagerPortfolio;