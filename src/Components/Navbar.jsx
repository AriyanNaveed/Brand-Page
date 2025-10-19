import React from "react";

const Navbar = () => {
  return (
    <nav className="h-[72px] w-full max-w-7xl flex items-center justify-between mx-auto px-6">
      <img src="/brand_logo.svg" alt="Logo" className="h-8" />

      <ul className="hidden md:flex gap-6 text-sm font-medium">
        <li className="cursor-pointer hover:opacity-80">Menu</li>
        <li className="cursor-pointer hover:opacity-80">Location</li>
        <li className="cursor-pointer hover:opacity-80">About</li>
        <li className="cursor-pointer hover:opacity-80">Contact</li>
      </ul>

      <div className="flex items-center">
        <button className="cursor-pointer bg-[var(--red)] text-white px-4 py-1.5 h-8 font-medium hover:opacity-90 md:ml-0">
          Login
        </button>

        {/* Hamburger for mobile */}
        <div className="md:hidden ml-4">
          <button className="text-white focus:outline-none">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
