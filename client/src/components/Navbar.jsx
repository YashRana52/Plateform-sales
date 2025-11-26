import React from "react";
import { assets } from "../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import {
  BoxIcon,
  GripIcon,
  ListIcon,
  MenuIcon,
  MessageCircleMoreIcon,
  XIcon,
} from "lucide-react";
import { useClerk, useUser, UserButton } from "@clerk/clerk-react";

function Navbar() {
  const { user } = useUser();
  const { openSignIn } = useClerk();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = React.useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    scrollTo(0, 0);
  };

  // ----- PROTECTED ROUTE HANDLER -----
  const gotoOrLogin = (path) => {
    if (!user) {
      openSignIn();
    } else {
      navigate(path);
      scrollTo(0, 0);
    }
  };

  return (
    <nav className="h-20">
      {/* TOP NAV */}
      <div className="fixed left-0 top-0 right-0 z-100 flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white transition-all">
        {/* LOGO */}
        <img
          src={assets.logo}
          alt="logo"
          className="h-10 cursor-pointer"
          onClick={() => gotoOrLogin("/")}
        />

        {/* DESKTOP MENU */}
        <div className="hidden sm:flex items-center gap-6 text-gray-800">
          <Link to="/">Home</Link>

          <Link to="/marketplace">Marketplace</Link>

          <button onClick={() => gotoOrLogin("/messages")}>Messages</button>

          <button onClick={() => gotoOrLogin("/my-listings")}>
            My Listings
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">
          {!user ? (
            <button
              onClick={openSignIn}
              className="max-sm:hidden px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full"
            >
              Login
            </button>
          ) : (
            <UserButton afterSignOutUrl="/">
              <UserButton.MenuItems>
                <UserButton.Action
                  label="Marketplace"
                  labelIcon={<GripIcon size={16} />}
                  onClick={() => navigate("/marketplace")}
                />
                <UserButton.Action
                  label="Messages"
                  labelIcon={<MessageCircleMoreIcon size={16} />}
                  onClick={() => navigate("/messages")}
                />
                <UserButton.Action
                  label="My Listings"
                  labelIcon={<ListIcon size={16} />}
                  onClick={() => navigate("/my-listings")}
                />
                <UserButton.Action
                  label="My Orders"
                  labelIcon={<BoxIcon size={16} />}
                  onClick={() => navigate("/my-orders")}
                />
              </UserButton.MenuItems>
            </UserButton>
          )}

          {/* MOBILE MENU ICON */}
          <MenuIcon
            onClick={() => setMenuOpen(true)}
            className="sm:hidden cursor-pointer"
          />
        </div>
      </div>

      {/* MOBILE SLIDE MENU */}
      <div
        className={`sm:hidden fixed inset-0 bg-white z-[200] transition-all duration-300 ease-in-out 
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex flex-col items-center justify-center h-full text-xl font-semibold gap-8">
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>

          <Link to="/marketplace" onClick={closeMenu}>
            Marketplace
          </Link>

          <button
            onClick={() => {
              gotoOrLogin("/messages");
              closeMenu();
            }}
          >
            Messages
          </button>

          <button
            onClick={() => {
              gotoOrLogin("/my-listings");
              closeMenu();
            }}
          >
            My Listings
          </button>

          {!user ? (
            <button
              onClick={() => {
                openSignIn();
                closeMenu();
              }}
              className="px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full"
            >
              Login
            </button>
          ) : (
            <UserButton />
          )}

          <XIcon
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-6 text-gray-600 cursor-pointer"
            size={32}
          />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
