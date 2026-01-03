import { NavLink } from "react-router-dom";
import { useState } from "react";

function NavigationLinks() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-slate-600 p-5">
      <div className="flex justify-between items-center">
        {/* Logo / Title */}
        <h1 className="text-white text-xl font-bold">MyApp</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-5 text-white">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/products">Products</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
          <li><NavLink to="/cart">Cart</NavLink></li>
        </ul>

        {/* Hamburger Button */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden flex flex-col gap-4 mt-4 text-white">
          <li><NavLink onClick={() => setIsOpen(false)} to="/">Home</NavLink></li>
          <li><NavLink onClick={() => setIsOpen(false)} to="/about">About</NavLink></li>
          <li><NavLink onClick={() => setIsOpen(false)} to="/products">Products</NavLink></li>
          <li><NavLink onClick={() => setIsOpen(false)} to="/contact">Contact</NavLink></li>
          <li><NavLink onClick={() => setIsOpen(false)} to="/cart">Cart</NavLink></li>
        </ul>
      )}
    </nav>
  );
}

export default NavigationLinks;
