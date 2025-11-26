import { PricingTable } from "@clerk/clerk-react";
import React from "react";

function Plans() {
  return (
    <div className="max-w-2xl mx-auto my-30 max-md:px-4 ">
      <div className="text-center">
        <h2 className="text-gray-700 text-4xl font-semibold">
          Choose Your Plan
        </h2>
        <p className="text-gray-500 text-sm max-w-md mx-auto mb-10">
          Start for free scale up as you grow. Find the plan that’s right for
          you.
        </p>
      </div>
      <div>
        <PricingTable />
      </div>
    </div>
  );
}

export default Plans;
