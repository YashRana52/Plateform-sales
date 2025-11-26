import { ChevronDown, Filter, X } from "lucide-react";
import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function FilterSidebar({
  showFilterPhone,
  setShowFilterPhone,
  filters,
  setFilters,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const currency = import.meta.env.VITE_CURRENCY || "USD";

  const [search, setSearch] = useState(searchParams.get("search") || "");

  const [expandedSections, setExpandedSections] = useState({
    plateform: true,
    price: true,
    followers: true,
    niche: true,
    status: true,
  });

  const onChangeSearch = (e) => {
    setSearch(e.target.value);
    if (e.target.value.trim() !== "") {
      setSearchParams({ search: e.target.value });
    } else {
      navigate("/marketplace");
    }
  };

  const toggleSection = (s) => {
    setExpandedSections((prev) => ({ ...prev, [s]: !prev[s] }));
  };

  const onFiltersChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const clearFilter = () => {
    setFilters({
      plateform: null,
      maxPrice: 10000,
      minFollowers: 0,
      niche: null,
      verified: false,
      monetized: false,
    });
  };

  const plateform = [
    { value: "youtube", label: "YouTube" },
    { value: "instagram", label: "Instagram" },
    { value: "tiktok", label: "TikTok" },
    { value: "twitter", label: "Twitter" },
    { value: "linkedin", label: "LinkedIn" },
    { value: "facebook", label: "Facebook" },
  ];

  const niches = [
    { value: "lifestyle", label: "Lifestyle" },
    { value: "technology", label: "Technology" },
    { value: "fashion", label: "Fashion" },
    { value: "fitness", label: "Fitness" },
    { value: "travel", label: "Travel" },
    { value: "food", label: "Food" },
    { value: "beauty", label: "Beauty" },
    { value: "gaming", label: "Gaming" },
    { value: "education", label: "Education" },
  ];

  return (
    <div
      className={`${
        showFilterPhone ? "max-sm:fixed max-sm:inset-0" : "max-sm:hidden"
      } bg-white border border-gray-200 rounded-lg shadow-sm z-50
      h-fit md:sticky top-24 md:min-w-[260px] max-sm:h-screen max-sm:overflow-y-auto`}
    >
      {/* Header */}
      <div className="p-4 border-b flex items-center justify-between">
        <div className="flex items-center gap-2 text-gray-700">
          <Filter className="size-4" />
          <h3 className="font-semibold">Filters</h3>
        </div>

        <div className="flex items-center gap-2">
          <X
            onClick={clearFilter}
            className="size-6 p-1 text-gray-500 hover:text-gray-700 cursor-pointer hover:bg-gray-100 rounded"
          />

          <button
            onClick={() => setShowFilterPhone(false)}
            className="sm:hidden text-sm border border-gray-600 px-3 py-1 rounded"
          >
            Apply
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 space-y-6 max-sm:h-[calc(100vh-100px)] max-sm:overflow-y-auto">
        {/* Search */}
        <input
          type="text"
          value={search}
          onChange={onChangeSearch}
          placeholder="Search by username, platform, niche..."
          className="w-full border text-sm px-2 py-1 rounded-md outline-indigo-500"
        />

        {/* PLATFORM FILTER */}
        <div>
          <button
            onClick={() => toggleSection("plateform")}
            className="flex items-center justify-between w-full mb-2"
          >
            <span className="font-medium text-sm">Platform</span>
            <ChevronDown
              className={`size-4 transition-transform ${
                expandedSections.plateform ? "rotate-180" : ""
              }`}
            />
          </button>

          {expandedSections.plateform && (
            <div className="flex flex-col gap-2">
              {plateform.map((pf) => (
                <label
                  key={pf.value}
                  className="flex items-center gap-2 text-sm"
                >
                  <input
                    type="checkbox"
                    checked={filters.plateform?.includes(pf.value) || false}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      const current = filters.plateform || [];

                      const updated = checked
                        ? [...current, pf.value]
                        : current.filter((p) => p !== pf.value);

                      onFiltersChange({
                        plateform: updated.length > 0 ? updated : null,
                      });
                    }}
                  />
                  {pf.label}
                </label>
              ))}
            </div>
          )}
        </div>

        {/* PRICE */}
        <div>
          <button
            onClick={() => toggleSection("price")}
            className="flex items-center justify-between w-full mb-2"
          >
            <span className="font-medium text-sm">Price Range</span>
            <ChevronDown
              className={`size-4 transition-transform ${
                expandedSections.price ? "rotate-180" : ""
              }`}
            />
          </button>

          {expandedSections.price && (
            <div className="space-y-3">
              <input
                type="range"
                min="0"
                max="10000"
                step="100"
                value={filters.maxPrice}
                onChange={(e) =>
                  onFiltersChange({ maxPrice: parseInt(e.target.value) })
                }
                className="w-full accent-indigo-600"
              />

              <div className="flex justify-between text-sm text-gray-600">
                <span>{currency} 0</span>
                <span>
                  {currency} {filters.maxPrice.toLocaleString()}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* FOLLOWERS */}
        <div>
          <button
            onClick={() => toggleSection("followers")}
            className="flex items-center justify-between w-full mb-2"
          >
            <span className="font-medium text-sm">Followers Range</span>
            <ChevronDown
              className={`size-4 transition-transform ${
                expandedSections.followers ? "rotate-180" : ""
              }`}
            />
          </button>

          {expandedSections.followers && (
            <select
              className="w-full border p-2 rounded-md text-sm"
              value={filters.minFollowers}
              onChange={(e) =>
                onFiltersChange({ minFollowers: parseInt(e.target.value) })
              }
            >
              <option value={0}>Any amount</option>
              <option value={1000}>1K+</option>
              <option value={10000}>10K+</option>
              <option value={50000}>50K+</option>
              <option value={100000}>100K+</option>
              <option value={500000}>500K+</option>
              <option value={1000000}>1M+</option>
            </select>
          )}
        </div>

        {/* NICHE */}
        <div>
          <button
            onClick={() => toggleSection("niche")}
            className="flex items-center justify-between w-full mb-2"
          >
            <span className="font-medium text-sm">Niche</span>
            <ChevronDown
              className={`size-4 transition-transform ${
                expandedSections.niche ? "rotate-180" : ""
              }`}
            />
          </button>

          {expandedSections.niche && (
            <select
              className="w-full border p-2 rounded-md text-sm"
              value={filters.niche || ""}
              onChange={(e) =>
                onFiltersChange({
                  niche: e.target.value === "" ? null : e.target.value,
                })
              }
            >
              <option value="">All Niches</option>
              {niches.map((n) => (
                <option key={n.value} value={n.value}>
                  {n.label}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* STATUS */}
        <div>
          <button
            onClick={() => toggleSection("status")}
            className="flex items-center justify-between w-full mb-2"
          >
            <span className="font-medium text-sm">Status</span>
            <ChevronDown
              className={`size-4 transition-transform ${
                expandedSections.status ? "rotate-180" : ""
              }`}
            />
          </button>

          {expandedSections.status && (
            <div className="flex flex-col gap-2">
              <label className="flex gap-2 text-sm items-center">
                <input
                  type="checkbox"
                  checked={filters.verified}
                  onChange={(e) =>
                    onFiltersChange({ verified: e.target.checked })
                  }
                />
                Verified account only
              </label>

              <label className="flex gap-2 text-sm items-center">
                <input
                  type="checkbox"
                  checked={filters.monetized}
                  onChange={(e) =>
                    onFiltersChange({ monetized: e.target.checked })
                  }
                />
                Monetized account only
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FilterSidebar;
