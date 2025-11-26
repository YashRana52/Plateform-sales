import React from "react";
import Title from "./Title";
import { useSelector } from "react-redux";
import { List } from "lucide-react";
import ListingCard from "./ListingCard";

function LatestListings() {
  const { listings } = useSelector((state) => state.listings);

  return (
    <div className="mt-20 mb-20">
      <Title
        title={"Latest Listings"}
        description={
          "Discover the hottest social profiles available right now."
        }
      />

      <div className="flex flex-col gap-6 px-6">
        {listings.slice(0, 4).map((listing, index) => (
          <div key={index} className="mx-auto w-full max-w-3xl rounded-xl">
            <ListingCard listing={listing} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default LatestListings;
