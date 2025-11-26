import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getProfileLink, platformIcons } from "../assets/assets";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowLeftIcon,
  ArrowRightSquareIcon,
  Calendar,
  CheckCircle2,
  ChevronLeftIcon,
  ChevronRightIcon,
  DollarSign,
  Eye,
  LineChart,
  Loader2,
  MapPin,
  MessageSquareMoreIcon,
  ShoppingBagIcon,
  Users,
} from "lucide-react";
import { setChat } from "../app/features/chatSlice";

function ListingDetails() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currency = import.meta.env.VITE_CURRENCY || "USD";

  const [listing, setListing] = useState(null);
  const { listingId } = useParams();
  const { listings } = useSelector((state) => state.listings);
  const [current, setCurrent] = useState(0);

  const purchaseAccount = async () => {};

  const loadChatbox = async () => {
    dispatch(setChat({ listing: listing }));
  };

  useEffect(() => {
    const selectedListing = listings.find((l) => l.id === listingId);
    if (selectedListing) setListing(selectedListing);
  }, [listingId, listings]);

  if (!listing) {
    return (
      <div className="h-screen flex justify-center items-center">
        <Loader2 className="size-7 animate-spin text-indigo-600" />
      </div>
    );
  }

  const images = listing.images || [];
  const profileLink = getProfileLink(listing.platform, listing.username);

  const prevSlide = () => {
    setCurrent((p) => (p === 0 ? images.length - 1 : p - 1));
  };
  const nextSlide = () => {
    setCurrent((p) => (p === images.length - 1 ? 0 : p + 1));
  };

  return (
    <div className="mx-auto min-h-screen px-4 md:px-10 lg:px-24 py-4">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 mb-4"
      >
        <ArrowLeftIcon className="size-5" /> Back
      </button>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT (2 columns width) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Header Card */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              {/* Left */}
              <div className="flex items-start gap-3">
                <div className="p-3 rounded-xl bg-gray-100">
                  {platformIcons[listing.platform]}
                </div>

                <div>
                  <h2 className="flex items-center gap-2 text-xl font-semibold text-gray-800">
                    {listing.title}

                    <Link target="_blank" to={profileLink}>
                      <ArrowRightSquareIcon className="size-4 hover:text-indigo-500" />
                    </Link>
                  </h2>

                  <p className="text-gray-600 text-sm">
                    @{listing.username} •{" "}
                    {listing.platform.charAt(0).toUpperCase() +
                      listing.platform.slice(1)}
                  </p>

                  <div className="flex gap-2 mt-2 flex-wrap">
                    {listing.verified && (
                      <span className="flex items-center text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> Verified
                      </span>
                    )}

                    {listing.monetized && (
                      <span className="flex items-center text-xs bg-green-50 text-green-600 px-2 py-1 rounded-md">
                        <DollarSign className="w-3 h-3 mr-1" /> Monetized
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Right */}
              <div className="text-right">
                <h3 className="text-2xl font-bold text-gray-900">
                  {currency} {listing.price.toLocaleString()}
                </h3>
                <p className="text-sm text-gray-500">RUPEES</p>
              </div>
            </div>
          </div>

          {/* Screenshots */}
          {images.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="p-4 border-b">
                <h4 className="font-semibold text-gray-800">Screenshots</h4>
              </div>

              <div className="relative w-full aspect-video overflow-hidden">
                <div
                  className="flex transition-transform duration-300"
                  style={{ transform: `translateX(-${current * 100}%)` }}
                >
                  {images.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt=""
                      className="w-full object-cover shrink-0"
                    />
                  ))}
                </div>

                {/* Buttons */}
                <button
                  onClick={prevSlide}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white p-2 rounded-full shadow"
                >
                  <ChevronLeftIcon />
                </button>

                <button
                  onClick={nextSlide}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white p-2 rounded-full shadow"
                >
                  <ChevronRightIcon />
                </button>

                {/* Dots */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      className={`w-3 h-3 rounded-full ${
                        current === i ? "bg-indigo-600" : "bg-gray-300"
                      }`}
                    ></button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Account Metrics */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="p-4 border-b">
              <h4 className="font-semibold text-gray-800">Account Metrics</h4>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">
              <MetricBox
                icon={<Users className="text-gray-400 w-6 h-6" />}
                value={listing.followers_count.toLocaleString()}
                label="Followers"
              />
              <MetricBox
                icon={<LineChart className="text-gray-400 w-6 h-6" />}
                value={listing.engagement_rate + "%"}
                label="Engagement"
              />
              <MetricBox
                icon={<Eye className="text-gray-400 w-6 h-6" />}
                value={listing.monthly_views.toLocaleString()}
                label="Monthly Views"
              />
              <MetricBox
                icon={<Calendar className="text-gray-400 w-6 h-6" />}
                value={new Date(listing.created_at).toLocaleDateString()}
                label="Listed On"
              />
            </div>
          </div>
          {/* Description */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h4 className="font-semibold text-gray-800 mb-4">Description</h4>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line text-sm">
              {listing.description ||
                "No description provided for this listing."}
            </p>
          </div>

          {/* Additionla details */}

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="p-4 border-b border-gray-100">
              <h4 className="font-semibold text-gray-800 mb-4">
                Additional details
              </h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 text-sm">
              <div>
                <p className="text-gray-500">Niche</p>
                <p className="font-medium capitalize ">
                  {listing.niche || "Not specified"}
                </p>
              </div>
              <div>
                <p className="text-gray-500">Primary Country</p>
                <p className="font-medium flex items-center  ">
                  <MapPin className="size-4  mr-1" />{" "}
                  {listing.country || "Not specified"}
                </p>
              </div>
              <div>
                <p className="text-gray-500">Audience Age</p>
                <p className="font-medium   ">
                  {listing.age_range || "Not specified"}
                </p>
              </div>
              <div>
                <p className="text-gray-500">Platform Verified</p>
                <p className="font-medium   ">
                  {listing?.plateformAssured ? "Yes" : "No"}
                </p>
              </div>
              <div>
                <p className="text-gray-500">Monetization</p>
                <p className="font-medium   ">
                  {listing?.monetized ? "Enabled" : "Disabled"}
                </p>
              </div>
              <div>
                <p className="text-gray-500">Status</p>
                <p className="font-medium capitalize">{listing?.status}</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR (Buy Box) */}
        <div className="w-full">
          <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5 sm:sticky sm:top-20">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
              Seller Information
            </h3>

            <div className="flex items-center gap-3 mb-3">
              <img
                className="w-9 h-9 sm:size-10 rounded-full"
                src={listing.owner?.image}
                alt="seller image"
              />
              <div>
                <p className="font-medium text-gray-800">
                  {listing.owner?.name}
                </p>
                <p className="text-sm text-gray-600">{listing.owner?.email}</p>
              </div>
            </div>

            <div className="text-sm sm:text-base">
              Member Since{" "}
              <span className="font-medium text-gray-500">
                {new Date(listing.owner?.createdAt).toLocaleDateString()}
              </span>
            </div>

            <button
              onClick={loadChatbox}
              className="flex items-center justify-center w-full mt-4 bg-indigo-600 text-white py-2 font-semibold rounded-lg hover:bg-indigo-700"
            >
              <MessageSquareMoreIcon className="size-4 mr-1" /> Chat
            </button>

            {listing.isCredentialChanged && (
              <button
                onClick={purchaseAccount}
                className="w-full mt-2 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition text-sm font-semibold flex items-center justify-center gap-2"
              >
                <ShoppingBagIcon className="size-4 mr-1" /> Purchase
              </button>
            )}
          </div>
        </div>
      </div>
      {/* Footer */}

      <div className="bg-white border-t border-gray-200 py-4 text-center mt-28">
        <p className="text-sm text-gray-500">
          © 2025 <span className="font-medium text-gray-600">yashrana</span>.
          All rights reserved.
        </p>
      </div>
    </div>
  );
}

function MetricBox({ icon, value, label }) {
  return (
    <div className="text-center">
      <div className="flex justify-center mb-1">{icon}</div>
      <p className="font-semibold text-gray-800 text-lg">{value}</p>
      <p className="text-gray-500 text-xs">{label}</p>
    </div>
  );
}

export default ListingDetails;
