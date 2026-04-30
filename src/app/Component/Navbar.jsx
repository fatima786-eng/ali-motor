"use client"; // Required for useState in Next.js App Router

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="nav">
      <div className="logo">
        <span className="logoIcon">⚙️</span>
        <span>Ali Motors</span>
      </div>

      {/* Hamburger Icon (Visible only on mobile) */}
      <div className={`hamburger ${isOpen ? "active" : ""}`} onClick={toggleMenu}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      {/* Menu Links */}
      <div className={`menu ${isOpen ? "open" : ""}`}>
        <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
        <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
        <Link href="/services" onClick={() => setIsOpen(false)}>Services</Link>
        <Link href="/gallery" onClick={() => setIsOpen(false)}>Gallery</Link>
        <Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
        
        {/* Move button inside menu for mobile view */}
        <button className="navBtnMobile">Book Service</button>
      </div>

      {/* Desktop Button (Hidden on mobile) */}
      <button className="btn desktopBtn">Book Service</button>
    </nav>
  );
}