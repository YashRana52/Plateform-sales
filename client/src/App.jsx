import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import MarketPlace from "./pages/MarketPlace";
import MyListing from "./pages/MyListing";
import ListingDetails from "./pages/ListingDetails";
import ManageListing from "./pages/ManageListing";
import Message from "./pages/Message";
import MyOrdrs from "./pages/MyOrdrs";
import Loading from "./pages/Loading";
import Navbar from "./components/Navbar";
import ChatBox from "./components/ChatBox";

function App() {
  const { pathname } = useLocation();
  return (
    <div>
      {!pathname.includes("/admin") && (
        <>
          {" "}
          <Navbar />
        </>
      )}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/marketplace" element={<MarketPlace />} />
        <Route path="/my-listings" element={<MyListing />} />
        <Route path="/listing/:listingId" element={<ListingDetails />} />
        <Route path="/create-listing" element={<ManageListing />} />
        <Route path="/edit-listing/:id" element={<ManageListing />} />
        <Route path="/messages" element={<Message />} />
        <Route path="/my-orders" element={<MyOrdrs />} />
        <Route path="/loading" element={<Loading />} />
      </Routes>
      <ChatBox />
    </div>
  );
}

export default App;
