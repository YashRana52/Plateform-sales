import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Sparkles } from "lucide-react";

function Hero() {
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const onSubmitHandler = (e) => {
    e.preventDefault();
    if (input.trim()) {
      navigate(`/marketplace?search=${encodeURIComponent(input)}`);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-100">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 text-center px-6 md:px-12 lg:px-24 max-w-6xl mx-auto">
        {/* Trust Badges + Avatars */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
          <div className="flex -space-x-4">
            {[
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
              "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
              "https://images.unsplash.com/photo-1517841905240-472988babdf9",
              "https://randomuser.me/api/portraits/men/86.jpg",
            ].map((src, i) => (
              <img
                key={i}
                src={`${src}?q=80&w=200`}
                alt="user"
                className="w-12 h-12 rounded-full border-2xl ring-4 ring-white shadow-lg hover:scale-110 transition-transform duration-300"
              />
            ))}
            <div className="w-12 h-12 rounded-full-2xl bg-gradient-to-br from-purple-500 to-pink-500 ring-4 ring-white flex items-center justify-center text-white font-bold text-sm shadow-lg">
              +100
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Sparkles
                  key={i}
                  className="w-5 h-5 text-yellow-500 fill-yellow-500 drop-shadow"
                />
              ))}
            </div>
            <p className="text-gray-700 font-medium">
              Trusted by 10,000+ creators
            </p>
          </div>
        </div>

        {/* Main Headline
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-tight md:leading-tighter">
          Buy & Sell Premium
          <br />
          <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
            Social Profiles
          </span>{" "}
          Instantly
        </h1>

        <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto font-light">
          The #1 secure marketplace for Instagram, TikTok, YouTube, Twitter & Telegram accounts.
          Verified sellers • Escrow protection • Instant delivery.
        </p>

        {/* Modern Search Bar */}
        <form
          onSubmit={onSubmitHandler}
          className="mt-12 max-w-2xl mx-auto relative group"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-80 transition duration-500"></div>

            <div className="relative bg-white/90 backdrop-blur-2xl border border-white/30 rounded-2xl shadow-2xl overflow-hidden">
              <div className="flex items-center">
                <div className="pl-6 text-gray-400">
                  <Search className="w-6 h-6" />
                </div>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Search by username,  platform... "
                  className="w-full py-6 pl-4 pr-32 text-gray-800 placeholder-gray-500 bg-transparent outline-none text-lg"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold px-10 py-4 rounded-xl hover:shadow-xl hover:shadow-purple-500/30 transform hover:scale-105 transition-all duration-300"
                >
                  Search Now
                </button>
              </div>
            </div>
          </div>

          {/* Popular Searches */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {["Gaming", "Fitness", "Beauty", "Crypto", "100K+", "Verified"].map(
              (tag) => (
                <button
                  key={tag}
                  onClick={() => {
                    setInput(tag.toLowerCase());
                    navigate(`/marketplace?search=${tag.toLowerCase()}`);
                  }}
                  className="px-5 py-2 bg-white/60 backdrop-blur border border-white/40 rounded-full text-sm font-medium text-gray-700 hover:bg-white hover:shadow-lg transition"
                >
                  {tag}
                </button>
              )
            )}
          </div>
        </form>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {[
            { num: "50K+", label: "Accounts Sold" },
            { num: "$5M+", label: "Volume Traded" },
            { num: "4.9", label: "Avg Rating" },
            { num: "24/7", label: "Support" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <h3 className="text-4xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {stat.num}
              </h3>
              <p className="text-gray-600 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tailwind Animation for Blobs */}
      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 12s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}

export default Hero;
