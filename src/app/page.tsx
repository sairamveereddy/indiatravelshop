"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const heroImages = [
  "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=3840&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=3840&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=3840&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=3840&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=3840&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=3840&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=3840&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=3840&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=3840&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1471922694854-ff1b63b20054?q=80&w=3840&auto=format&fit=crop"
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50 font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <header className="absolute top-0 w-full z-50 bg-transparent transition-all pt-4">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-white/80 text-white shadow-lg group-hover:scale-105 transition-transform backdrop-blur-md">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
            </div>
            <div className="text-lg sm:text-3xl font-black tracking-wider sm:tracking-widest text-white uppercase drop-shadow-md block leading-tight">
              Indias Travel Shop
            </div>
          </Link>
          <nav className="hidden lg:flex space-x-8 items-center text-white/90 drop-shadow-sm">
            <a href="#destinations" className="text-sm font-semibold hover:text-white transition-colors uppercase tracking-wider">Destinations</a>
            <a href="#services" className="text-sm font-semibold hover:text-white transition-colors uppercase tracking-wider">Services</a>
            <Link href="/ai-trip-analyser" className="text-sm font-bold text-white bg-purple-600/50 hover:bg-purple-600/80 px-4 py-2 rounded-full backdrop-blur-sm transition-all flex items-center gap-2 uppercase tracking-wider border border-purple-400/30">
              ✨ AI Analyser
            </Link>
            <a href="#contact" className="text-sm font-semibold hover:text-white transition-colors uppercase tracking-wider">Contact</a>
          </nav>
          <a href="tel:+919059819698" className="px-5 py-2.5 sm:px-6 sm:py-3 bg-white text-black font-bold rounded-full hover:bg-neutral-200 transition-all shadow-xl hover:scale-105 uppercase tracking-wider text-xs sm:text-sm whitespace-nowrap">
            <span className="hidden sm:inline">Call Us Now</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        {heroImages.map((img, index) => (
          <div 
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100" : "opacity-0"}`}
          >
            <Image 
              src={img} 
              alt="Beautiful destination" 
              fill 
              className={`object-cover transform ${index === currentSlide ? "scale-105 motion-safe:animate-[pulse_20s_ease-in-out_infinite_alternate]" : "scale-100"}`}
              priority={index === 0}
            />
          </div>
        ))}
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent z-10" />
        
        <div className="container relative z-20 mx-auto px-4 text-center md:text-left">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tight mb-4 sm:mb-6 leading-tight max-w-4xl drop-shadow-lg">
            Travel—<br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-200 drop-shadow-sm">Beyond the Itinerary</span>
          </h1>
          <p className="text-lg md:text-2xl text-white mb-10 max-w-2xl font-medium drop-shadow-xl">
            We craft getaways that allow you to experience your dream destinations on a personal level. Based in India, serving the world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 md:justify-start justify-center items-center sm:items-stretch">
            <a href="#destinations" className="w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 bg-white text-blue-900 font-semibold rounded-full hover:bg-neutral-100 transition-all transform hover:scale-105 text-base sm:text-lg text-center shadow-xl">
              Explore Destinations
            </a>
            <Link href="/ai-trip-analyser" className="w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 bg-purple-600/90 backdrop-blur-md border border-purple-400 text-white font-semibold rounded-full hover:bg-purple-600 transition-all transform hover:scale-105 text-base sm:text-lg flex justify-center items-center shadow-xl shadow-purple-900/30">
              ✨ Try AI Trip Analyser
            </Link>
          </div>
          
          {/* Slide Indicators */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {heroImages.map((_, index) => (
              <button 
                key={index} 
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${index === currentSlide ? "bg-white scale-125" : "bg-white/50 hover:bg-white/80"}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section id="destinations" className="py-32 bg-neutral-50 dark:bg-neutral-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Popular Destinations</h2>
            <p className="text-neutral-500 dark:text-neutral-400 max-w-2xl mx-auto text-lg md:text-xl font-light">
              From the vibrant streets of India to the romantic charm of Paris, we have the perfect destination for your next getaway.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { name: 'Taj Mahal, India', img: '/images/india.png', desc: 'Rich culture, heritage, and diverse landscapes.' },
              { name: 'Jaipur, India', img: '/images/jaipur.png', desc: 'The stunning Pink City and its historic palaces.' },
              { name: 'Kerala, India', img: '/images/kerala.png', desc: 'Serene backwaters and lush green nature.' },
              { name: 'Dubai', img: '/images/dubai.png', desc: 'Luxury shopping and ultramodern architecture.' },
              { name: 'Singapore', img: '/images/singapore.png', desc: 'Modern architecture and lush green spaces.' },
              { name: 'Bangkok', img: '/images/bangkok.png', desc: 'Vibrant street life and beautiful shrines.' },
              { name: 'Paris', img: '/images/paris.png', desc: 'The city of light, romance, and iconic art.' },
              { name: 'Tokyo', img: '/images/tokyo.png', desc: 'Neon-lit skyscrapers and historic temples.' },
              { name: 'Beautiful Beach', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1024&auto=format&fit=crop', desc: 'Pristine white sand and crystal clear waters.' },
              { name: 'London', img: '/images/london.png', desc: 'Historic charm meets modern culture.' }
            ].map((dest, i) => (
              <div key={i} className="group relative rounded-3xl overflow-hidden shadow-xl shadow-black/5 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 transform hover:-translate-y-2 bg-white dark:bg-neutral-800">
                <div className="relative h-72 w-full overflow-hidden">
                  <Image src={dest.img} alt={dest.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="absolute bottom-0 left-0 p-5 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <h3 className="text-xl font-bold text-white mb-1 drop-shadow-md">{dest.name}</h3>
                  <p className="text-neutral-200 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 drop-shadow">{dest.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 md:mb-8 tracking-tight">Why Choose Indias Travel Shop?</h2>
              <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 mb-8 md:mb-10 font-light leading-relaxed">
                We believe travel is more than just ticking boxes on an itinerary. It&apos;s about creating memories that last a lifetime. Our expert advisors carefully curate every detail of your journey.
              </p>
              <ul className="space-y-8">
                {[
                  { title: 'Personalized Itineraries', desc: 'Tailor-made trips designed around your unique preferences and style.' },
                  { title: 'Trusted Global Guides', desc: 'We send trusted guides along with tourists to any country if needed, ensuring a safe and stress-free experience.' },
                  { title: 'AI Trip Analyser', desc: 'Paste any AI-generated itinerary and our human experts will bring it to reality with careful curation.' },
                  { title: '24/7 Support', desc: 'We are with you every step of the way, no matter where you are in the world.' }
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-5 p-4 rounded-2xl hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors">
                    <div className="mt-1 w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 shadow-sm">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="relative h-[650px] w-full rounded-[2.5rem] overflow-hidden shadow-2xl">
                <Image src="/images/dubai.png" alt="Luxury Travel" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent mix-blend-overlay" />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-white dark:bg-neutral-800 p-8 rounded-3xl shadow-2xl hidden md:block border border-neutral-100 dark:border-neutral-700">
                <div className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 mb-2">8+</div>
                <div className="text-neutral-500 font-medium tracking-wide uppercase text-sm">Years of Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600 dark:bg-blue-900" />
        <div className="absolute inset-0 opacity-20 bg-[url('/images/singapore.png')] bg-cover bg-center mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 md:mb-8 tracking-tight drop-shadow-lg">Ready for your next adventure?</h2>
          <p className="text-xl md:text-2xl text-blue-100 mb-10 md:mb-12 max-w-3xl mx-auto font-light drop-shadow px-4">
            Contact Indias Travel Shop today and let us plan the perfect getaway for you.
          </p>
          <div className="inline-flex flex-col sm:flex-row items-stretch justify-center gap-4 sm:gap-6 w-full max-w-2xl mx-auto px-4 sm:px-0">
            <a href="tel:+919059819698" className="px-6 py-4 sm:px-12 sm:py-6 bg-white text-blue-600 font-bold rounded-full hover:bg-neutral-100 transition-all transform hover:scale-105 text-lg sm:text-xl shadow-2xl shadow-black/20 w-full flex items-center justify-center">
              Call +91 90598 19698
            </a>
            <Link href="/ai-trip-analyser" className="px-6 py-4 sm:px-12 sm:py-6 bg-purple-600 text-white font-bold rounded-full hover:bg-purple-700 transition-all transform hover:scale-105 text-lg sm:text-xl shadow-2xl shadow-purple-900/40 w-full flex items-center justify-center gap-2 border border-purple-400">
              ✨ Try AI Trip Analyser
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-950 text-neutral-400 py-16 border-t border-neutral-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12 border-b border-neutral-800 pb-12">
            <div className="text-3xl font-black text-white tracking-tighter flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-white/80 text-white shadow-lg">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
              </div>
              Indias Travel Shop
            </div>
            <div className="flex gap-6">
              <a href="https://www.instagram.com/indias_travel_shop" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm">
              &copy; {new Date().getFullYear()} Indias Travel Shop. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
