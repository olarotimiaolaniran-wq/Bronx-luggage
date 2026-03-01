/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  Clock, 
  Calendar, 
  Mail, 
  Phone, 
  ChevronRight, 
  Menu, 
  X,
  ArrowRight,
  Facebook,
  Twitter,
  Instagram,
  User,
  Heart
} from 'lucide-react';
import { PRODUCTS, BRANDS } from './data';

// --- Components ---

const Ticker = () => {
  const [dateTime, setDateTime] = useState(new Date());
  const [location, setLocation] = useState('Detecting location...');

  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(`${position.coords.latitude.toFixed(2)}°N, ${position.coords.longitude.toFixed(2)}°E`);
        },
        () => setLocation('Location access denied')
      );
    }

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 w-full bg-zinc-900 text-white py-2 overflow-hidden z-50 border-t border-white/10">
      <div className="flex whitespace-nowrap animate-marquee">
        <span className="mx-8 flex items-center gap-2">
          <Clock className="w-4 h-4" /> {dateTime.toLocaleTimeString()}
        </span>
        <span className="mx-8 flex items-center gap-2">
          <Calendar className="w-4 h-4" /> {dateTime.toLocaleDateString()}
        </span>
        <span className="mx-8 flex items-center gap-2">
          <MapPin className="w-4 h-4" /> {location}
        </span>
        <span className="mx-8 uppercase tracking-widest text-xs opacity-50">
          Bronx Luggage - Excellence in Travel Since 1995
        </span>
        <span className="mx-8 flex items-center gap-2">
          <Clock className="w-4 h-4" /> {dateTime.toLocaleTimeString()}
        </span>
        <span className="mx-8 flex items-center gap-2">
          <Calendar className="w-4 h-4" /> {dateTime.toLocaleDateString()}
        </span>
        <span className="mx-8 flex items-center gap-2">
          <MapPin className="w-4 h-4" /> {location}
        </span>
      </div>
    </div>
  );
};

const ProductCard = ({ product }) => {
  const [rating, setRating] = useState(product.rating);

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-zinc-100"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button className="p-2 bg-white/90 backdrop-blur rounded-full shadow-sm hover:bg-white transition-colors">
            <Heart className="w-4 h-4 text-zinc-600" />
          </button>
        </div>
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="w-full py-2 bg-white text-zinc-900 rounded-lg font-medium text-sm hover:bg-zinc-100 transition-colors">
            View Specifications
          </button>
        </div>
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1">{product.brand}</p>
            <h3 className="font-bold text-zinc-900 group-hover:text-indigo-600 transition-colors">{product.name}</h3>
          </div>
          <p className="font-bold text-indigo-600">${product.price}</p>
        </div>
        <div className="flex items-center gap-1 mb-3">
          {[1, 2, 3, 4, 5].map((star) => (
            <button 
              key={star}
              onClick={() => setRating(star)}
              className="focus:outline-none"
            >
              <Star 
                className={`w-4 h-4 ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-zinc-200'}`} 
              />
            </button>
          ))}
          <span className="text-xs text-zinc-400 ml-1">({rating.toFixed(1)})</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="px-2 py-1 bg-zinc-100 text-zinc-600 text-[10px] font-bold uppercase rounded">{product.size}</span>
          <span className="px-2 py-1 bg-zinc-100 text-zinc-600 text-[10px] font-bold uppercase rounded">{product.category}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterGender, setFilterGender] = useState('All');
  const [filterPrice, setFilterPrice] = useState('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [visitorCount, setVisitorCount] = useState(1248);
  const [feedback, setFeedback] = useState({ name: '', email: '', message: '', rating: 5 });

  useEffect(() => {
    const interval = setInterval(() => {
      setVisitorCount(prev => prev + Math.floor(Math.random() * 3));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const catMatch = filterCategory === 'All' || p.category === filterCategory;
      const genMatch = filterGender === 'All' || p.gender === filterGender || p.gender === 'Unisex';
      const priceMatch = filterPrice === 'All' || 
        (filterPrice === 'Under $100' && p.price < 100) ||
        (filterPrice === '$100 - $250' && p.price >= 100 && p.price <= 250) ||
        (filterPrice === 'Over $250' && p.price > 250);
      return catMatch && genMatch && priceMatch;
    });
  }, [filterCategory, filterGender, filterPrice]);

  const navItems = ['Home', 'Shop', 'Brands', 'Gallery', 'About Us', 'Contact Us'];

  const renderContent = () => {
    switch (activeTab) {
      case 'Home':
        return (
          <div className="space-y-20">
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden rounded-3xl mx-4 mt-4">
              <img 
                src="https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&q=80&w=1920" 
                alt="Hero"
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
              <div className="relative z-10 text-center text-white px-4 max-w-4xl">
                <motion.h1 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-6xl md:text-8xl font-black mb-6 tracking-tighter"
                >
                  TRAVEL IN <br />
                  <span className="text-indigo-400">EXCELLENCE.</span>
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-xl md:text-2xl font-light mb-10 opacity-90"
                >
                  Bronx Luggage offers a curated selection of high-quality travel gear 
                  designed to last a lifetime. From affordable sets to premium brands.
                </motion.p>
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-wrap justify-center gap-4"
                >
                  <button 
                    onClick={() => setActiveTab('Shop')}
                    className="px-8 py-4 bg-white text-zinc-900 rounded-full font-bold hover:bg-indigo-500 hover:text-white transition-all duration-300 flex items-center gap-2"
                  >
                    Explore Collection <ArrowRight className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => setActiveTab('About Us')}
                    className="px-8 py-4 bg-white/10 backdrop-blur border border-white/20 text-white rounded-full font-bold hover:bg-white/20 transition-all duration-300"
                  >
                    Our Story
                  </button>
                </motion.div>
              </div>
            </section>

            <section className="container mx-auto px-4">
              <div className="flex justify-between items-end mb-12">
                <div>
                  <h2 className="text-4xl font-black tracking-tight text-zinc-900">BROWSE CATEGORIES</h2>
                  <p className="text-zinc-500 mt-2">Find the perfect companion for your next journey.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { name: 'Luggage', img: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&q=80&w=800' },
                  { name: 'Bags', img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=800' },
                  { name: 'Backpacks', img: 'https://images.unsplash.com/photo-1553062407-98eeb94c6a62?auto=format&fit=crop&q=80&w=800' }
                ].map((cat) => (
                  <motion.div 
                    key={cat.name}
                    whileHover={{ y: -10 }}
                    onClick={() => { setFilterCategory(cat.name); setActiveTab('Shop'); }}
                    className="relative h-96 rounded-2xl overflow-hidden cursor-pointer group"
                  >
                    <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-8 left-8">
                      <h3 className="text-3xl font-black text-white mb-2">{cat.name.toUpperCase()}</h3>
                      <p className="text-white/70 flex items-center gap-2">Shop Now <ChevronRight className="w-4 h-4" /></p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>
        );
      case 'Shop':
        return (
          <div className="container mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row gap-8">
              <aside className="w-full md:w-64 space-y-8">
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-zinc-400 mb-4 flex items-center gap-2">
                    <Filter className="w-4 h-4" /> Filters
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <p className="font-bold text-zinc-900 mb-3">Category</p>
                      <div className="space-y-2">
                        {['All', 'Luggage', 'Bags', 'Backpacks'].map(cat => (
                          <button 
                            key={cat}
                            onClick={() => setFilterCategory(cat)}
                            className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${filterCategory === cat ? 'bg-indigo-600 text-white' : 'hover:bg-zinc-100 text-zinc-600'}`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="font-bold text-zinc-900 mb-3">Gender</p>
                      <div className="space-y-2">
                        {['All', 'Men', 'Women'].map(gen => (
                          <button 
                            key={gen}
                            onClick={() => setFilterGender(gen)}
                            className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${filterGender === gen ? 'bg-indigo-600 text-white' : 'hover:bg-zinc-100 text-zinc-600'}`}
                          >
                            {gen}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="font-bold text-zinc-900 mb-3">Price Range</p>
                      <div className="space-y-2">
                        {['All', 'Under $100', '$100 - $250', 'Over $250'].map(price => (
                          <button 
                            key={price}
                            onClick={() => setFilterPrice(price)}
                            className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${filterPrice === price ? 'bg-indigo-600 text-white' : 'hover:bg-zinc-100 text-zinc-600'}`}
                          >
                            {price}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </aside>

              <main className="flex-1">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-black text-zinc-900">{filterCategory === 'All' ? 'ALL PRODUCTS' : filterCategory.toUpperCase()}</h2>
                  <p className="text-zinc-400 text-sm font-medium">{filteredProducts.length} items found</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.map(product => (
                      <div key={product.id}>
                        <ProductCard product={product} />
                      </div>
                    ))}
                  </AnimatePresence>
                </div>
              </main>
            </div>
          </div>
        );
      case 'Brands':
        return (
          <div className="container mx-auto px-4 py-20">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-5xl font-black tracking-tight text-zinc-900 mb-4">OUR BRANDS</h2>
              <p className="text-zinc-500">We partner with the world's leading luggage manufacturers to bring you quality you can trust.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {BRANDS.map(brand => (
                <motion.div 
                  key={brand.name}
                  whileHover={{ y: -5 }}
                  className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm text-center"
                >
                  <div className="w-24 h-24 mx-auto mb-6 rounded-2xl overflow-hidden bg-zinc-50 flex items-center justify-center">
                    <img src={brand.logo} alt={brand.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-3">{brand.name}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{brand.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        );
      case 'Gallery':
        return (
          <div className="container mx-auto px-4 py-20">
            <h2 className="text-4xl font-black text-zinc-900 mb-12 text-center">GALLERY</h2>
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              {[
                'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87',
                'https://images.unsplash.com/photo-1548036328-c9fa89d128fa',
                'https://images.unsplash.com/photo-1553062407-98eeb94c6a62',
                'https://images.unsplash.com/photo-1584917865442-de89df76afd3',
                'https://images.unsplash.com/photo-1572509018340-67443106da11',
                'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3',
                'https://images.unsplash.com/photo-1553913861-c0fddf2619ee',
                'https://images.unsplash.com/photo-1473625247510-8ceb1760943f',
                'https://images.unsplash.com/photo-1503376780353-7e6692767b70'
              ].map((img, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="overflow-hidden rounded-2xl"
                >
                  <img 
                    src={`${img}?auto=format&fit=crop&q=80&w=800`} 
                    alt={`Gallery ${idx}`} 
                    className="w-full hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        );
      case 'About Us':
        return (
          <div className="container mx-auto px-4 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-5xl font-black text-zinc-900 mb-8">BRONX LUGGAGE</h2>
                <div className="space-y-6 text-zinc-600 leading-relaxed text-lg">
                  <p>
                    Located in the heart of the Festival Marketplace, Bronx Luggage has been the 
                    trusted destination for travelers for over two decades. We believe that 
                    high-quality luggage is more than just a container for your belongings—it's 
                    a companion for your life's greatest adventures.
                  </p>
                  <p>
                    Our curated selection ranges from affordable sets for the occasional traveler 
                    to the world's most prestigious brands for the global nomad. Every piece in 
                    our store is selected for its durability, functionality, and style.
                  </p>
                  <div className="grid grid-cols-2 gap-8 pt-8">
                    <div>
                      <p className="text-3xl font-black text-indigo-600">25+</p>
                      <p className="text-sm font-bold text-zinc-400 uppercase">Years Experience</p>
                    </div>
                    <div>
                      <p className="text-3xl font-black text-indigo-600">50k+</p>
                      <p className="text-sm font-bold text-zinc-400 uppercase">Happy Travelers</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1473625247510-8ceb1760943f?auto=format&fit=crop&q=80&w=1200" 
                  alt="About" 
                  className="rounded-3xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-8 -left-8 bg-indigo-600 text-white p-8 rounded-3xl hidden md:block">
                  <p className="text-xl font-bold italic">"Quality that travels with you."</p>
                </div>
              </div>
            </div>
          </div>
        );
      case 'Contact Us':
        return (
          <div className="container mx-auto px-4 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div>
                <h2 className="text-4xl font-black text-zinc-900 mb-8">GET IN TOUCH</h2>
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-zinc-900">Our Location</p>
                      <p className="text-zinc-500">Festival Marketplace, Suite 104<br />Bronx, NY 10451</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-zinc-900">Email Us</p>
                      <p className="text-zinc-500">hello@bronxluggage.com<br />support@bronxluggage.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-zinc-900">Call Us</p>
                      <p className="text-zinc-500">+1 (718) 555-0123<br />Mon-Sat: 10am - 8pm</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 p-8 bg-zinc-900 rounded-3xl text-white">
                  <h3 className="text-xl font-bold mb-4">Developed By</h3>
                  <p className="opacity-70 mb-2">Olarotimi Olaniran</p>
                  <p className="opacity-70 mb-2">olarotimiaolaniran@gmail.com</p>
                  <p className="opacity-70">Lagos, Nigeria</p>
                </div>
              </div>

              <div className="bg-white p-10 rounded-3xl border border-zinc-100 shadow-xl">
                <h3 className="text-2xl font-bold text-zinc-900 mb-6">Send Feedback</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-zinc-400 uppercase">Name</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 bg-zinc-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-zinc-400 uppercase">Email</label>
                      <input 
                        type="email" 
                        className="w-full px-4 py-3 bg-zinc-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-400 uppercase">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button 
                          key={star}
                          type="button"
                          onClick={() => setFeedback({...feedback, rating: star})}
                          className={`p-2 rounded-lg transition-colors ${feedback.rating >= star ? 'bg-yellow-100 text-yellow-600' : 'bg-zinc-50 text-zinc-300'}`}
                        >
                          <Star className={`w-5 h-5 ${feedback.rating >= star ? 'fill-current' : ''}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-400 uppercase">Message</label>
                    <textarea 
                      rows={4}
                      className="w-full px-4 py-3 bg-zinc-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-500"
                      placeholder="Tell us about your experience..."
                    />
                  </div>
                  <button className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                    Submit Feedback
                  </button>
                </form>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 pb-16">
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setActiveTab('Home')}
            >
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <span className="text-xl font-black tracking-tighter">BRONX <span className="text-indigo-600">LUGGAGE</span></span>
            </div>

            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveTab(item)}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                    activeTab === item 
                      ? 'bg-indigo-600 text-white scale-105 shadow-lg shadow-indigo-200' 
                      : 'text-zinc-500 hover:text-indigo-600 hover:bg-indigo-50'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3 px-4 py-2 bg-zinc-100 rounded-full">
              <User className="w-4 h-4 text-zinc-400" />
              <div className="text-right">
                <p className="text-[10px] font-black text-zinc-400 uppercase leading-none">Visitors</p>
                <p className="text-sm font-bold text-zinc-900 leading-none">{visitorCount.toLocaleString()}</p>
              </div>
            </div>
            
            <button className="p-2 text-zinc-500 hover:text-indigo-600 transition-colors">
              <Search className="w-6 h-6" />
            </button>
            
            <button 
              className="lg:hidden p-2 text-zinc-500"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-b border-zinc-100 overflow-hidden"
            >
              <div className="p-4 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item}
                    onClick={() => { setActiveTab(item); setIsMenuOpen(false); }}
                    className={`block w-full text-left px-4 py-3 rounded-xl font-bold ${
                      activeTab === item ? 'bg-indigo-600 text-white' : 'text-zinc-500'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-white border-t border-zinc-100 pt-20 pb-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <span className="text-lg font-black tracking-tighter">BRONX LUGGAGE</span>
              </div>
              <p className="text-zinc-500 leading-relaxed">
                Premium travel gear for the modern explorer. Quality that lasts a lifetime.
              </p>
              <div className="flex gap-4">
                <button className="p-2 bg-zinc-100 rounded-lg text-zinc-500 hover:bg-indigo-600 hover:text-white transition-all">
                  <Facebook className="w-5 h-5" />
                </button>
                <button className="p-2 bg-zinc-100 rounded-lg text-zinc-500 hover:bg-indigo-600 hover:text-white transition-all">
                  <Twitter className="w-5 h-5" />
                </button>
                <button className="p-2 bg-zinc-100 rounded-lg text-zinc-500 hover:bg-indigo-600 hover:text-white transition-all">
                  <Instagram className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-zinc-900 mb-6">Quick Links</h4>
              <ul className="space-y-4 text-zinc-500">
                {['Home', 'Shop', 'Brands', 'Gallery'].map(link => (
                  <li key={link}>
                    <button onClick={() => setActiveTab(link)} className="hover:text-indigo-600 transition-colors">{link}</button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-zinc-900 mb-6">Support</h4>
              <ul className="space-y-4 text-zinc-500">
                {['About Us', 'Contact Us', 'Site Map', 'Privacy Policy'].map(link => (
                  <li key={link}>
                    <button onClick={() => setActiveTab(link === 'Site Map' || link === 'Privacy Policy' ? 'Home' : link)} className="hover:text-indigo-600 transition-colors">{link}</button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-zinc-900 mb-6">Newsletter</h4>
              <p className="text-zinc-500 mb-4">Subscribe for travel tips and exclusive offers.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email address"
                  className="flex-1 px-4 py-2 bg-zinc-100 border-none rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-zinc-100 text-center text-zinc-400 text-sm">
            <p>© 2026 Bronx Luggage. All rights reserved. Designed with excellence.</p>
          </div>
        </div>
      </footer>

      <Ticker />
    </div>
  );
}
