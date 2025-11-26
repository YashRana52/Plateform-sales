import React, { useState } from "react";
import { ArrowLeftIcon, FilterIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import ListingCard from "../components/ListingCard";
import FilterSidebar from "../components/FilterSidebar";

function MarketPlace() {
  const navigate = useNavigate();
  const { listings } = useSelector((state) => state.listings);

  // FILTER STATES
  const [showFilterPhone, setShowFilterPhone] = useState(false);
  const [filters, setFilters] = useState({
    plateform: null,
    maxPrice: 100000,
    minFollowers: 0,
    niche: null,
    verified: false,
    monetized: false,
  });

  // FILTER FUNCTION
  const filteredListings = listings.filter((listing) => {
    // Platform filter
    if (
      filters.plateform &&
      filters.plateform.length > 0 &&
      !filters.plateform.includes(listing.platform)
    ) {
      return false;
    }

    //  Price filter
    if (listing.price > filters.maxPrice) {
      return false;
    }

    //  Followers filter
    if (listing.followers < filters.minFollowers) {
      return false;
    }

    //  Niche filter
    if (filters.niche && listing.niche !== filters.niche) {
      return false;
    }

    //  Verified filter
    if (filters.verified && !listing.verified) {
      return false;
    }

    //  Monetized filter
    if (filters.monetized && !listing.monetized) {
      return false;
    }

    return true;
  });

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32">
      {/* Back + Mobile Filter */}
      <div className="flex items-center justify-between text-slate-500">
        <button
          onClick={() => {
            navigate("/");
            scrollTo(0, 0);
          }}
          className="flex items-center gap-2 py-5"
        >
          <ArrowLeftIcon className="size-4" />
          Back to Home
        </button>

        <button
          onClick={() => setShowFilterPhone(true)}
          className="sm:hidden text-sm flex items-center gap-2 py-5"
        >
          <FilterIcon className="size-4" size={20} />
          Filters
        </button>
      </div>

      {/* Layout */}
      <div className="relative flex items-start justify-between gap-8 pb-8">
        {/* LEFT SIDEBAR */}
        <FilterSidebar
          setFilters={setFilters}
          filters={filters}
          showFilterPhone={showFilterPhone}
          setShowFilterPhone={setShowFilterPhone}
        />

        {/* LISTING CARDS */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredListings
            .sort((a, b) => (a.featured ? -1 : b.featured ? 1 : 0))
            .map((listing, index) => (
              <ListingCard listing={listing} key={index} />
            ))}
        </div>
      </div>
    </div>
  );
}

export default MarketPlace;
