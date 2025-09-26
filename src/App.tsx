import React, { useEffect, useState } from 'react';
import { BatteryChargingIcon, ActivityIcon, HeartPulseIcon, StarIcon, MenuIcon, XIcon, ShieldIcon, BrainIcon, ClockIcon, CheckCircleIcon } from 'lucide-react';
export function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollCTA, setShowScrollCTA] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      // Show the floating CTA after scrolling past the hero section
      if (window.scrollY > 600) {
        setShowScrollCTA(true);
      } else {
        setShowScrollCTA(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  return <div className="font-sans">
      {/* Header/Navigation */}
      <header className="bg-white shadow-sm sticky top-0 z-50 transition-all duration-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <img src="https://images.unsplash.com/photo-1612442443556-09b5b309e637?q=80&w=2070&auto=format&fit=crop" alt="CellStart Logo" className="h-10 w-auto" />
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#benefits" className="text-[#0057a6] hover:text-[#002f5c] font-medium transition-colors duration-300">
                Benefits
              </a>
              <a href="#ingredients" className="text-[#0057a6] hover:text-[#002f5c] font-medium transition-colors duration-300">
                Ingredients
              </a>
              <a href="#how-it-works" className="text-[#0057a6] hover:text-[#002f5c] font-medium transition-colors duration-300">
                How It Works
              </a>
              <a href="#testimonials" className="text-[#0057a6] hover:text-[#002f5c] font-medium transition-colors duration-300">
                Testimonials
              </a>
              <a href="#faq" className="text-[#0057a6] hover:text-[#002f5c] font-medium transition-colors duration-300">
                FAQ
              </a>
            </nav>
            <div className="hidden md:block">
              <button className="bg-[#002f5c] text-white px-4 py-2 rounded-md font-medium hover:bg-[#00244a] transition-colors duration-300 shadow-md hover:shadow-lg">
                Shop Now
              </button>
            </div>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-[#0057a6] hover:text-[#002f5c] transition-colors">
                {isMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
              </button>
            </div>
          </div>
        </div>
        {/* Mobile Menu */}
        {isMenuOpen && <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 shadow-lg animate-fade-in-down">
            <nav className="flex flex-col space-y-4">
              <a href="#benefits" className="text-[#0057a6] hover:text-[#002f5c] font-medium transition-colors" onClick={() => setIsMenuOpen(false)}>
                Benefits
              </a>
              <a href="#ingredients" className="text-[#0057a6] hover:text-[#002f5c] font-medium transition-colors" onClick={() => setIsMenuOpen(false)}>
                Ingredients
              </a>
              <a href="#how-it-works" className="text-[#0057a6] hover:text-[#002f5c] font-medium transition-colors" onClick={() => setIsMenuOpen(false)}>
                How It Works
              </a>
              <a href="#testimonials" className="text-[#0057a6] hover:text-[#002f5c] font-medium transition-colors" onClick={() => setIsMenuOpen(false)}>
                Testimonials
              </a>
              <a href="#faq" className="text-[#0057a6] hover:text-[#002f5c] font-medium transition-colors" onClick={() => setIsMenuOpen(false)}>
                FAQ
              </a>
              <button className="bg-[#002f5c] text-white px-4 py-2 rounded-md font-medium hover:bg-[#00244a] transition-colors w-full mt-2">
                Shop Now
              </button>
            </nav>
          </div>}
      </header>
      {/* Floating CTA Button */}
      {showScrollCTA && <div className="fixed bottom-6 right-6 z-50 animate-fade-in">
          <button className="bg-[#002f5c] text-white px-4 py-3 rounded-full font-bold text-lg hover:bg-[#00244a] transition-colors shadow-lg flex items-center space-x-2">
            <span>Order Now</span>
            <CheckCircleIcon size={20} />
          </button>
        </div>}
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-white py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0 animate-fade-in-up">
              <div className="inline-block bg-blue-100 text-[#0057a6] px-4 py-1 rounded-full font-semibold text-sm mb-4">
                Scientifically Proven Formula
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#002f5c] font-['Cabin'] leading-tight">
                Revitalize Your{' '}
                <span className="text-[#0057a6]">Cellular Health</span>
              </h1>
              <p className="mt-6 text-xl text-[#0057a6] font-['Source_Sans_Pro'] max-w-xl leading-relaxed">
                ChronoNAD+ is a revolutionary dietary supplement taken once
                daily to restore declining NAD+ levels, helping you feel more
                vibrant and energized at the cellular level.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button className="bg-[#002f5c] text-white px-6 py-3 rounded-md font-bold text-lg hover:bg-[#00244a] transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-1">
                  Try ChronoNAD+ Today
                </button>
                <button className="border-2 border-[#0057a6] text-[#0057a6] px-6 py-3 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors">
                  Learn More
                </button>
              </div>
              <div className="mt-8 flex items-center space-x-4">
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                      <img src={`https://randomuser.me/api/portraits/men/${20 + i}.jpg`} alt="Customer" className="w-full h-full object-cover" />
                    </div>)}
                </div>
                <div className="text-[#0057a6]">
                  <span className="font-bold">1,000+</span> happy customers
                </div>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center animate-fade-in">
              <div className="relative">
                <div className="absolute -top-6 -right-6 bg-yellow-100 text-yellow-800 rounded-full px-4 py-1 font-bold text-sm transform rotate-12">
                  1.7x More Effective!
                </div>
                <img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2030&auto=format&fit=crop" alt="ChronoNAD+ Product" className="max-w-xs md:max-w-sm rounded-lg shadow-2xl" />
                <div className="absolute -bottom-4 -left-4 bg-green-100 text-green-800 rounded-full px-4 py-1 font-bold text-sm">
                  60-Day Guarantee
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Benefits Section */}
      <section id="benefits" className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block bg-blue-100 text-[#0057a6] px-4 py-1 rounded-full font-semibold text-sm mb-4">
              Why Choose ChronoNAD+
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#002f5c] font-['Cabin']">
              The Benefits of ChronoNAD+
            </h2>
            <p className="mt-4 text-lg text-[#0057a6] font-['Source_Sans_Pro'] max-w-3xl mx-auto">
              Our advanced formula is designed to support your body at the
              cellular level, providing multiple benefits for your overall
              health and wellbeing.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl shadow-lg border border-blue-100 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="bg-[#002f5c] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                <BatteryChargingIcon size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#002f5c] font-['Cabin'] mb-4 text-center">
                Increased Energy
              </h3>
              <p className="text-[#0057a6] font-['Source_Sans_Pro'] text-center">
                Restore NAD+ levels to help your cells produce more energy,
                reducing fatigue and increasing vitality throughout your day.
              </p>
              <div className="mt-6 pt-6 border-t border-blue-100">
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircleIcon size={18} className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span className="text-[#0057a6]">
                      Combats afternoon energy slumps
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon size={18} className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span className="text-[#0057a6]">
                      Supports cellular energy production
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl shadow-lg border border-blue-100 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="bg-[#002f5c] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                <HeartPulseIcon size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#002f5c] font-['Cabin'] mb-4 text-center">
                Cellular Health
              </h3>
              <p className="text-[#0057a6] font-['Source_Sans_Pro'] text-center">
                Support your body's natural cellular repair mechanisms for
                improved overall health and longevity.
              </p>
              <div className="mt-6 pt-6 border-t border-blue-100">
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircleIcon size={18} className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span className="text-[#0057a6]">
                      Supports DNA repair processes
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon size={18} className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span className="text-[#0057a6]">
                      Promotes cellular resilience
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl shadow-lg border border-blue-100 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="bg-[#002f5c] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
                <ActivityIcon size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-[#002f5c] font-['Cabin'] mb-4 text-center">
                Metabolic Support
              </h3>
              <p className="text-[#0057a6] font-['Source_Sans_Pro'] text-center">
                Help optimize your metabolism for better energy utilization and
                overall performance throughout the day.
              </p>
              <div className="mt-6 pt-6 border-t border-blue-100">
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircleIcon size={18} className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span className="text-[#0057a6]">
                      Supports healthy metabolism
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircleIcon size={18} className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span className="text-[#0057a6]">
                      Enhances nutrient utilization
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Ingredients Section (New) */}
      <section id="ingredients" className="py-20 lg:py-28 bg-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block bg-white text-[#0057a6] px-4 py-1 rounded-full font-semibold text-sm mb-4">
              Premium Ingredients
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#002f5c] font-['Cabin']">
              What's Inside ChronoNAD+
            </h2>
            <p className="mt-4 text-lg text-[#0057a6] font-['Source_Sans_Pro'] max-w-3xl mx-auto">
              Our formula combines scientifically-backed ingredients to maximize
              cellular benefits
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="p-6 border-b md:border-b-0 md:border-r border-gray-100">
                    <div className="flex items-center mb-4">
                      <div className="bg-blue-100 p-3 rounded-full mr-4">
                        <ShieldIcon size={24} className="text-[#0057a6]" />
                      </div>
                      <h3 className="font-bold text-[#002f5c] text-lg">
                        Nicotinamide Riboside
                      </h3>
                    </div>
                    <p className="text-[#0057a6]">
                      A direct precursor to NAD+ that helps increase cellular
                      levels more effectively than other forms.
                    </p>
                  </div>
                  <div className="p-6 border-b md:border-b-0 border-gray-100">
                    <div className="flex items-center mb-4">
                      <div className="bg-purple-100 p-3 rounded-full mr-4">
                        <ActivityIcon size={24} className="text-purple-600" />
                      </div>
                      <h3 className="font-bold text-[#002f5c] text-lg">
                        Resveratrol
                      </h3>
                    </div>
                    <p className="text-[#0057a6]">
                      Works synergistically with NAD+ precursors to amplify
                      benefits up to 1.7x higher.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="p-6 border-b md:border-b-0 md:border-r border-gray-100">
                    <div className="flex items-center mb-4">
                      <div className="bg-green-100 p-3 rounded-full mr-4">
                        <BrainIcon size={24} className="text-green-600" />
                      </div>
                      <h3 className="font-bold text-[#002f5c] text-lg">
                        Pterostilbene
                      </h3>
                    </div>
                    <p className="text-[#0057a6]">
                      A potent antioxidant that helps protect cells from
                      oxidative stress and damage.
                    </p>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="bg-yellow-100 p-3 rounded-full mr-4">
                        <ClockIcon size={24} className="text-yellow-600" />
                      </div>
                      <h3 className="font-bold text-[#002f5c] text-lg">
                        Quercetin
                      </h3>
                    </div>
                    <p className="text-[#0057a6]">
                      Helps inhibit enzymes that break down NAD+, allowing for
                      sustained levels throughout the day.
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-8 bg-white p-6 rounded-xl shadow-lg border-l-4 border-[#002f5c]">
                <p className="text-[#0057a6] italic">
                  "Our proprietary blend is formulated based on the latest
                  scientific research to maximize NAD+ levels and provide
                  comprehensive cellular support."
                </p>
                <p className="mt-4 font-bold text-[#002f5c]">
                  — Dr. Sarah Williams, Cellular Biologist
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-200 rounded-full opacity-50"></div>
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-purple-200 rounded-full opacity-50"></div>
                <img src="https://images.unsplash.com/photo-1563203369-26f2e4a5ccf7?q=80&w=2070&auto=format&fit=crop" alt="ChronoNAD+ Ingredients" className="relative z-10 rounded-xl shadow-xl max-w-md w-full" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
                  <span className="font-bold text-[#002f5c]">
                    100% Vegan Formula
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block bg-blue-100 text-[#0057a6] px-4 py-1 rounded-full font-semibold text-sm mb-4">
              The Science
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#002f5c] font-['Cabin']">
              The Science Behind ChronoNAD+
            </h2>
            <p className="mt-4 text-lg text-[#0057a6] font-['Source_Sans_Pro'] max-w-3xl mx-auto">
              Understanding how our formula works to support your cellular
              health
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-xl overflow-hidden">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 p-8 lg:p-12">
                <h3 className="text-2xl font-bold text-[#002f5c] font-['Cabin'] mb-6">
                  The 1.7x Advantage
                </h3>
                <p className="text-[#0057a6] font-['Source_Sans_Pro'] mb-6 text-lg">
                  Research shows that combining NAD+ with Resveratrol can boost
                  NAD+ levels in our body up to 1.7x higher than using NAD+
                  alone.
                </p>
                <div className="mb-8 bg-blue-50 p-6 rounded-lg border-l-4 border-[#002f5c]">
                  <h4 className="text-xl font-bold text-[#002f5c] font-['Cabin'] mb-4">
                    How NAD+ Works:
                  </h4>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <div className="bg-[#002f5c] rounded-full p-1 mr-3 mt-1">
                        <CheckCircleIcon size={16} className="text-white" />
                      </div>
                      <span className="text-[#0057a6] font-['Source_Sans_Pro']">
                        Supports cellular energy production in mitochondria
                      </span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-[#002f5c] rounded-full p-1 mr-3 mt-1">
                        <CheckCircleIcon size={16} className="text-white" />
                      </div>
                      <span className="text-[#0057a6] font-['Source_Sans_Pro']">
                        Aids in DNA repair mechanisms to maintain cellular
                        integrity
                      </span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-[#002f5c] rounded-full p-1 mr-3 mt-1">
                        <CheckCircleIcon size={16} className="text-white" />
                      </div>
                      <span className="text-[#0057a6] font-['Source_Sans_Pro']">
                        Activates sirtuins, proteins that regulate cellular
                        health
                      </span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-[#002f5c] rounded-full p-1 mr-3 mt-1">
                        <CheckCircleIcon size={16} className="text-white" />
                      </div>
                      <span className="text-[#0057a6] font-['Source_Sans_Pro']">
                        Promotes healthy aging at the cellular level
                      </span>
                    </li>
                  </ul>
                </div>
                <p className="text-[#0057a6] font-['Source_Sans_Pro'] text-lg">
                  Our proprietary formula is designed to maximize absorption and
                  effectiveness, ensuring you get the most benefit from each
                  dose.
                </p>
              </div>
              <div className="md:w-1/2 bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center p-8 lg:p-12">
                <div className="text-center max-w-md">
                  <div className="inline-flex items-center justify-center mb-6">
                    <div className="text-6xl font-bold text-[#002f5c] font-['Cabin']">
                      1.7x
                    </div>
                    <div className="ml-3 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold transform rotate-12">
                      Clinically Tested
                    </div>
                  </div>
                  <p className="text-xl text-[#0057a6] font-['Source_Sans_Pro'] mb-8">
                    More effective than NAD+ alone
                  </p>
                  <div className="relative">
                    <div className="absolute -top-3 -left-3 w-6 h-6 bg-blue-200 rounded-full"></div>
                    <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-blue-200 rounded-full"></div>
                    <div className="bg-white rounded-xl p-8 shadow-lg">
                      <img src="https://images.unsplash.com/photo-1576671414121-aa2c3d49e5e2?q=80&w=2068&auto=format&fit=crop" alt="Lab research" className="w-16 h-16 rounded-full object-cover mx-auto mb-4 border-2 border-[#002f5c]" />
                      <p className="text-[#002f5c] font-['Source_Sans_Pro'] italic mb-4">
                        "Our advanced formula combines NAD+ precursors with
                        Resveratrol and other synergistic ingredients to
                        maximize cellular benefits."
                      </p>
                      <p className="text-[#0057a6] font-['Source_Sans_Pro'] font-semibold">
                        - Dr. James Chen, Chief Scientific Officer
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h4 className="font-bold text-[#002f5c] mb-2">
                Scientifically Backed
              </h4>
              <p className="text-[#0057a6]">
                Our formula is based on peer-reviewed research and clinical
                studies.
              </p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h4 className="font-bold text-[#002f5c] mb-2">Premium Quality</h4>
              <p className="text-[#0057a6]">
                Made in an FDA-registered facility following GMP standards.
              </p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h4 className="font-bold text-[#002f5c] mb-2">
                Third-Party Tested
              </h4>
              <p className="text-[#0057a6]">
                Each batch is independently tested for purity and potency.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 lg:py-28 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block bg-blue-100 text-[#0057a6] px-4 py-1 rounded-full font-semibold text-sm mb-4">
              Customer Stories
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#002f5c] font-['Cabin']">
              What Our Customers Say
            </h2>
            <p className="mt-4 text-lg text-[#0057a6] font-['Source_Sans_Pro'] max-w-3xl mx-auto">
              Real stories from people who have experienced the benefits of
              ChronoNAD+
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="flex items-center mb-6">
                {[...Array(5)].map((_, i) => <StarIcon key={i} size={20} className="text-yellow-400 fill-current" />)}
              </div>
              <p className="text-[#0057a6] font-['Source_Sans_Pro'] italic mb-6 text-lg">
                "I've been taking ChronoNAD+ for 3 months now, and the
                difference in my energy levels is remarkable. I feel more alert
                and focused throughout the day."
              </p>
              <div className="flex items-center">
                <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Sarah M." className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-[#002f5c]" />
                <div>
                  <div className="font-['Cabin'] font-bold text-[#002f5c]">
                    Sarah M., 52
                  </div>
                  <div className="text-sm text-[#0057a6]">
                    ChronoNAD+ user for 3 months
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="flex items-center mb-6">
                {[...Array(5)].map((_, i) => <StarIcon key={i} size={20} className="text-yellow-400 fill-current" />)}
              </div>
              <p className="text-[#0057a6] font-['Source_Sans_Pro'] italic mb-6 text-lg">
                "As someone in their 60s, I was looking for something to help
                maintain my active lifestyle. ChronoNAD+ has been a game-changer
                for my daily routine."
              </p>
              <div className="flex items-center">
                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Robert J." className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-[#002f5c]" />
                <div>
                  <div className="font-['Cabin'] font-bold text-[#002f5c]">
                    Robert J., 64
                  </div>
                  <div className="text-sm text-[#0057a6]">
                    ChronoNAD+ user for 6 months
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="flex items-center mb-6">
                {[...Array(5)].map((_, i) => <StarIcon key={i} size={20} className="text-yellow-400 fill-current" />)}
              </div>
              <p className="text-[#0057a6] font-['Source_Sans_Pro'] italic mb-6 text-lg">
                "I was skeptical at first, but after consistent use, I've
                noticed significant improvements in my recovery time after
                workouts and overall well-being."
              </p>
              <div className="flex items-center">
                <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Michelle T." className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-[#002f5c]" />
                <div>
                  <div className="font-['Cabin'] font-bold text-[#002f5c]">
                    Michelle T., 47
                  </div>
                  <div className="text-sm text-[#0057a6]">
                    ChronoNAD+ user for 2 months
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 text-center">
            <a href="#" className="inline-flex items-center text-[#0057a6] font-bold hover:text-[#002f5c] transition-colors">
              Read more customer stories
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section id="faq" className="py-20 lg:py-28 bg-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block bg-white text-[#0057a6] px-4 py-1 rounded-full font-semibold text-sm mb-4">
              Common Questions
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#002f5c] font-['Cabin']">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-lg text-[#0057a6] font-['Source_Sans_Pro'] max-w-3xl mx-auto">
              Get answers to common questions about ChronoNAD+
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6">
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-xl font-bold text-[#002f5c] font-['Cabin'] mb-3">
                  How should I take ChronoNAD+?
                </h3>
                <p className="text-[#0057a6] font-['Source_Sans_Pro']">
                  Take one capsule daily with water, preferably in the morning
                  with breakfast for optimal absorption. Consistent daily use is
                  recommended for best results.
                </p>
              </div>
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-xl font-bold text-[#002f5c] font-['Cabin'] mb-3">
                  How long before I notice results?
                </h3>
                <p className="text-[#0057a6] font-['Source_Sans_Pro']">
                  Most users report noticeable improvements in energy and
                  wellbeing within 2-3 weeks of consistent use, though
                  individual results may vary. For optimal results, we recommend
                  taking ChronoNAD+ for at least 90 days.
                </p>
              </div>
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-xl font-bold text-[#002f5c] font-['Cabin'] mb-3">
                  Are there any side effects?
                </h3>
                <p className="text-[#0057a6] font-['Source_Sans_Pro']">
                  ChronoNAD+ is made with high-quality ingredients and is
                  generally well-tolerated. As with any supplement, consult with
                  your healthcare provider before beginning use, especially if
                  you have any medical conditions or are taking medications.
                </p>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#002f5c] font-['Cabin'] mb-3">
                  Is ChronoNAD+ suitable for vegetarians?
                </h3>
                <p className="text-[#0057a6] font-['Source_Sans_Pro']">
                  Yes, ChronoNAD+ is vegetarian-friendly and does not contain
                  any animal-derived ingredients. Our capsules are made from
                  plant-based materials, and all ingredients are sourced with
                  sustainability in mind.
                </p>
              </div>
            </div>
            <div className="text-center mt-8">
              <a href="#" className="inline-flex items-center text-[#0057a6] font-bold hover:text-[#002f5c] transition-colors">
                View all FAQs
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-[#002f5c] to-[#00244a] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm p-8 md:p-12 rounded-2xl shadow-2xl">
              <div className="text-center animate-fade-in-up">
                <div className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-1 rounded-full font-semibold text-sm mb-6">
                  Limited Time Offer
                </div>
                <h2 className="text-3xl md:text-4xl font-bold font-['Cabin'] mb-6">
                  Start Your Journey to Better Cellular Health
                </h2>
                <p className="text-xl font-['Source_Sans_Pro'] mb-8 max-w-2xl mx-auto">
                  Join thousands of satisfied customers who have experienced the
                  benefits of ChronoNAD+. Try it risk-free with our 60-day
                  money-back guarantee.
                </p>
                <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold">1,000+</div>
                    <div className="text-sm opacity-80">Happy Customers</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold">60-Day</div>
                    <div className="text-sm opacity-80">
                      Money-Back Guarantee
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                    <div className="text-3xl font-bold">4.9/5</div>
                    <div className="text-sm opacity-80">Customer Rating</div>
                  </div>
                </div>
                <button className="bg-white text-[#002f5c] px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-100 transition-colors shadow-lg transform hover:-translate-y-1 hover:shadow-xl">
                  Order ChronoNAD+ Today
                </button>
                <p className="mt-6 text-sm font-['Source_Sans_Pro'] opacity-80">
                  Free shipping on all orders. Subscribe & save 15%.
                </p>
              </div>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg text-center">
                <img src="https://cdn-icons-png.flaticon.com/512/2037/2037448.png" alt="Free Shipping" className="w-12 h-12 mx-auto mb-4 opacity-90" />
                <h4 className="font-bold mb-2">Free Shipping</h4>
                <p className="text-sm opacity-80">
                  On all U.S. orders over $50
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg text-center">
                <img src="https://cdn-icons-png.flaticon.com/512/3247/3247968.png" alt="Secure Checkout" className="w-12 h-12 mx-auto mb-4 opacity-90" />
                <h4 className="font-bold mb-2">Secure Checkout</h4>
                <p className="text-sm opacity-80">100% protected & encrypted</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg text-center">
                <img src="https://cdn-icons-png.flaticon.com/512/2530/2530800.png" alt="Satisfaction Guarantee" className="w-12 h-12 mx-auto mb-4 opacity-90" />
                <h4 className="font-bold mb-2">Satisfaction Guarantee</h4>
                <p className="text-sm opacity-80">60-day money back promise</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-gray-100 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between">
            <div className="mb-12 md:mb-0 md:w-1/3">
              <img src="https://images.unsplash.com/photo-1612442443556-09b5b309e637?q=80&w=2070&auto=format&fit=crop" alt="CellStart Logo" className="h-10 w-auto mb-6" />
              <p className="text-[#0057a6] font-['Source_Sans_Pro'] max-w-xs mb-6">
                CellStart is dedicated to creating innovative supplements that
                support cellular health and promote longevity through
                cutting-edge science.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="bg-[#002f5c] text-white p-2 rounded-full hover:bg-[#0057a6] transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
                <a href="#" className="bg-[#002f5c] text-white p-2 rounded-full hover:bg-[#0057a6] transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10zm5.636 13.636c-.172.172-.454.172-.626 0L12 11.636l-5.01 5c-.172.172-.454.172-.626 0-.172-.172-.172-.454 0-.626L11.374 11 6.364 5.99c-.172-.172-.172-.454 0-.626.172-.172.454-.172.626 0L12 10.364l5.01-5c.172-.172.454-.172.626 0 .172.172.172.454 0 .626L12.626 11l5.01 5.01c.172.172.172.454 0 .626z" />
                  </svg>
                </a>
                <a href="#" className="bg-[#002f5c] text-white p-2 rounded-full hover:bg-[#0057a6] transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:w-2/3">
              <div>
                <h3 className="text-[#002f5c] font-['Cabin'] font-bold text-lg mb-4">
                  Products
                </h3>
                <ul className="space-y-3 text-[#0057a6] font-['Source_Sans_Pro']">
                  <li>
                    <a href="#" className="hover:text-[#002f5c] transition-colors">
                      ChronoNAD+
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-[#002f5c] transition-colors">
                      Cellular Energy
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-[#002f5c] transition-colors">
                      Immune Support
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-[#002f5c] transition-colors">
                      Bundles & Kits
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-[#002f5c] transition-colors">
                      Gift Cards
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-[#002f5c] font-['Cabin'] font-bold text-lg mb-4">
                  Company
                </h3>
                <ul className="space-y-3 text-[#0057a6] font-['Source_Sans_Pro']">
                  <li>
                    <a href="#" className="hover:text-[#002f5c] transition-colors">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-[#002f5c] transition-colors">
                      Science
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-[#002f5c] transition-colors">
                      Blog
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-[#002f5c] transition-colors">
                      Careers
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-[#002f5c] transition-colors">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-[#002f5c] font-['Cabin'] font-bold text-lg mb-4">
                  Support
                </h3>
                <ul className="space-y-3 text-[#0057a6] font-['Source_Sans_Pro']">
                  <li>
                    <a href="#" className="hover:text-[#002f5c] transition-colors">
                      FAQs
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-[#002f5c] transition-colors">
                      Shipping
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-[#002f5c] transition-colors">
                      Returns
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-[#002f5c] transition-colors">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-[#002f5c] transition-colors">
                      Terms of Service
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-gray-200">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-center md:text-left text-[#0057a6] font-['Source_Sans_Pro'] mb-4 md:mb-0">
                © {new Date().getFullYear()} CellStart. All rights reserved.
              </p>
              <div className="flex space-x-6">
                <a href="#" className="text-[#0057a6] hover:text-[#002f5c] transition-colors text-sm">
                  Privacy Policy
                </a>
                <a href="#" className="text-[#0057a6] hover:text-[#002f5c] transition-colors text-sm">
                  Terms of Service
                </a>
                <a href="#" className="text-[#0057a6] hover:text-[#002f5c] transition-colors text-sm">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
      {/* Add custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }
        .animate-fade-in-down {
          animation: fadeInDown 0.4s ease-out forwards;
        }
      `}</style>
    </div>;
}