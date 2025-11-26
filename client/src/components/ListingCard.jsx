import React from "react";
import { platformIcons } from "../assets/assets";
import { BadgeCheck, MapPin, Users, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

function ListingCard({ listing }) {
  const currency = import.meta.env.VITE_CURRENCY || "$";
  const navigate = useNavigate();

  return (
    <div
      onClick={() => {
        navigate(`/listing/${listing.id}`);
        window.scrollTo(0, 0);
      }}
      className="group relative bg-white/80 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 cursor-pointer transform hover:-translate-y-2"
    >
      {/* Featured Ribbon */}
      {listing.featured && (
        <div className="absolute top-0 left-0 z-10">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 blur-md opacity-70"></div>
            <span className="relative bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white text-xs font-bold px-6 py-1.5 rounded-br-2xl shadow-lg">
              Featured
            </span>
          </div>
        </div>
      )}

      {/* Verified Badge on Top Right */}
      {listing.verified && (
        <div className="absolute top-4 right-4 z-10">
          <div className="bg-white/90 backdrop-blur rounded-full p-2 shadow-lg">
            <BadgeCheck className="w-5 h-5 text-emerald-500" />
          </div>
        </div>
      )}

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-5">
          <div className="p-3 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl">
            {platformIcons[listing.platform]}
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg text-gray-900 group-hover:text-purple-600 transition">
              {listing.title}
            </h3>
            <p className="text-sm text-gray-500 mt-0.5">
              @{listing.username} •{" "}
              <span className="capitalize font-medium text-gray-700">
                {listing.platform}
              </span>
            </p>
          </div>
        </div>

        {/* Stats - Modern Chips */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl px-4 py-3">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-600" />
              <div>
                <p className="text-xs text-gray-600">Followers</p>
                <p className="font-bold text-gray-900">
                  {Number(listing.followers_count).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {listing.engagement_rate && (
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-xl px-4 py-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                <div>
                  <p className="text-xs text-gray-600">Engagement</p>
                  <p className="font-bold text-gray-900">
                    {listing.engagement_rate}%
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Niche + Location */}
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border border-purple-200">
            {listing.niche}
          </span>
          {listing.country && (
            <div className="flex items-center gap-1.5 text-sm text-gray-600">
              <MapPin className="w-4 h-4" />
              {listing.country}
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-6">
          {listing.description}
        </p>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {currency}
              {listing.price.toLocaleString()}
            </span>
            <span className="text-sm text-gray-500 ml-1">/ account</span>
          </div>

          <button className="relative overflow-hidden px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300 transform hover:scale-105">
            <span className="relative z-10">View Details</span>
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          </button>
        </div>
      </div>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent"></div>
      </div>
    </div>
  );
}

export default ListingCard;
