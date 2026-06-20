"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function AITripAnalyser() {
  const [itinerary, setItinerary] = useState("");
  const [locations, setLocations] = useState("");

  const handleSendToWhatsApp = () => {
    // Construct the WhatsApp message
    const message = `*✨ AI Trip Analyser Submission ✨*\n\n*Locations Identified:*\n${locations || 'Not specified'}\n\n*Original Itinerary:*\n${itinerary}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919059819698?text=${encodedMessage}`, "_blank");
  };

  const handleItineraryChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setItinerary(text);
  };

  return (
    <div className="min-h-screen relative font-sans selection:bg-purple-500/30 text-neutral-900 dark:text-neutral-50 overflow-hidden">
      {/* Dynamic Background Image */}
      <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=3840&auto=format&fit=crop')] bg-cover bg-center bg-fixed opacity-100" />
      <div className="absolute inset-0 z-0 bg-black/50 backdrop-blur-sm" />
      
      <header className="relative z-50 bg-transparent border-b border-white/10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-white text-white shadow-lg group-hover:scale-105 transition-transform bg-white/10 backdrop-blur-md">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
            </div>
            <div className="text-lg sm:text-3xl font-black tracking-wider sm:tracking-widest text-white uppercase drop-shadow-sm block leading-tight">
              Indias Travel Shop
            </div>
          </Link>
          <Link href="/" className="text-sm font-medium hover:text-white text-neutral-300 transition-colors bg-black/30 px-4 py-2 rounded-full border border-white/20 backdrop-blur-md">
            &larr; Back to Home
          </Link>
        </div>
      </header>

      <main className="relative z-10 container mx-auto px-4 py-16 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 text-white drop-shadow-lg leading-tight">
            ✨ AI Trip Analyser
          </h1>
          <p className="text-xl text-neutral-200 font-medium drop-shadow-md">
            Got an itinerary from an AI? Paste it below! We'll extract the details and our human experts will bring it to reality.
          </p>
        </div>

        <div className="bg-black/40 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 md:p-12 border border-white/20 text-white">
          <div className="mb-8">
            <label className="block text-lg font-bold mb-2">1. Paste your AI-generated Itinerary</label>
            <p className="text-sm text-neutral-300 mb-4">Paste the full text of the trip plan you received from ChatGPT, Gemini, or any other AI.</p>
            <textarea 
              className="w-full h-64 p-4 rounded-xl border border-white/20 bg-black/30 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all resize-y shadow-inner text-white placeholder:text-neutral-400"
              placeholder="e.g. Day 1: Arrive in Paris. Visit Eiffel Tower...&#10;Day 2: Louvre Museum..."
              value={itinerary}
              onChange={handleItineraryChange}
            />
          </div>

          <div className="mb-10">
            <label className="block text-lg font-bold mb-2">2. Verify Locations</label>
            <p className="text-sm text-neutral-300 mb-4">List the main cities or countries mentioned in the itinerary so our experts can quickly route your request.</p>
            <input 
              type="text"
              className="w-full p-4 rounded-xl border border-white/20 bg-black/30 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all shadow-inner text-white placeholder:text-neutral-400"
              placeholder="e.g. Paris, France; Rome, Italy"
              value={locations}
              onChange={(e) => setLocations(e.target.value)}
            />
          </div>

          <button 
            onClick={handleSendToWhatsApp}
            disabled={!itinerary}
            className={`w-full py-4 sm:py-5 px-4 sm:px-0 rounded-2xl text-white font-bold text-lg sm:text-xl flex items-center justify-center gap-2 sm:gap-3 transition-all ${itinerary ? 'bg-[#25D366] hover:bg-[#1DA851] shadow-lg shadow-[#25D366]/30 hover:scale-[1.02]' : 'bg-neutral-400 dark:bg-neutral-700 cursor-not-allowed'}`}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 sm:w-8 sm:h-8 shrink-0">
              <path d="M12.031 0C5.385 0 0 5.385 0 12.031c0 2.12.553 4.185 1.603 6l-1.603 5.861 6-1.576C7.815 23.447 9.88 24 12 24c6.646 0 12-5.385 12-12.031S18.677 0 12.031 0zm3.328 16.488c-.144.404-.848.784-1.189.824-.341.04-1.042.13-2.923-.65-2.274-.94-3.766-3.23-3.882-3.385-.116-.155-.928-1.233-.928-2.35 0-1.117.581-1.664.784-1.884.203-.22.446-.275.591-.275.145 0 .29.005.421.01.135.006.315-.05.49.37.18.435.605 1.48.665 1.6.06.12.09.265.015.415-.075.15-.115.24-.235.385-.12.145-.25.32-.36.435-.12.125-.245.26-.11.495.135.235.6 1.005 1.3 1.625.905.805 1.66 1.045 1.895 1.16.235.115.375.095.515-.06.14-.155.61-.715.77-.96.16-.245.32-.205.54-.125.22.08 1.39.655 1.63.775.24.12.4.18.46.28.06.1.06.58-.084.984z"/>
            </svg>
            Send Itinerary to Experts via WhatsApp
          </button>
          
          <p className="text-center text-xs text-neutral-400 mt-6 font-medium">
            By clicking this button, WhatsApp will open with a pre-filled message containing your itinerary and locations.
          </p>
        </div>
      </main>
    </div>
  );
}
