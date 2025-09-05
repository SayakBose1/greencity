"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Leaf, Menu, X } from "lucide-react";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "News", href: "/news" },
  { name: "Resources", href: "/resources" },
  { name: "Services", href: "/services" },
  { name: "Leaderboard", href: "/leaderboard" },
  { name: "Map", href: "/map" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-green-100" 
            : "bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className={`p-2 rounded-xl transition-colors duration-300 ${
                scrolled ? "bg-green-100" : "bg-white/20"
              }`}>
                <Leaf className={`w-6 h-6 transition-colors duration-300 ${
                  scrolled ? "text-green-600" : "text-white"
                }`} />
              </div>
              <Link 
                href="/" 
                className={`text-xl font-black tracking-tight transition-colors duration-300 ${
                  scrolled ? "text-green-900" : "text-white"
                }`}
              >
                GreenPulse
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    pathname === item.href
                      ? scrolled
                        ? "bg-green-100 text-green-900"
                        : "bg-white/20 text-white"
                      : scrolled
                        ? "text-slate-700 hover:bg-green-50 hover:text-green-800"
                        : "text-green-100 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Auth Buttons & Mobile Menu */}
            <div className="flex items-center space-x-3">
              {/* Desktop Auth Buttons */}
              <div className="hidden md:flex items-center space-x-3">
                <SignedOut>
                  <SignInButton>
                    <button className={`px-5 py-2 rounded-lg font-semibold transition-all duration-200 ${
                      scrolled
                        ? "bg-slate-100 text-slate-800 hover:bg-slate-200"
                        : "bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm"
                    }`}>
                      Sign In
                    </button>
                  </SignInButton>
                  <SignUpButton>
                    <button className="bg-gradient-to-r from-yellow-400 to-orange-400 text-slate-900 font-semibold px-5 py-2 rounded-lg hover:from-yellow-300 hover:to-orange-300 transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105">
                      Sign Up
                    </button>
                  </SignUpButton>
                </SignedOut>

                <SignedIn>
                  <div className="flex items-center space-x-2">
                    <UserButton 
                      afterSignOutUrl="/"
                      appearance={{
                        elements: {
                          avatarBox: "w-9 h-9 ring-2 ring-green-200 hover:ring-green-300 transition-all"
                        }
                      }}
                    />
                  </div>
                </SignedIn>
              </div>

              {/* Mobile menu button */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className={`md:hidden p-2 rounded-lg transition-colors duration-200 ${
                  scrolled 
                    ? "text-slate-800 hover:bg-slate-100" 
                    : "text-white hover:bg-white/10"
                }`}
                aria-label="Toggle menu"
              >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/10 bg-white/95 backdrop-blur-md">
            <div className="px-4 py-6 space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                    pathname === item.href
                      ? "bg-green-100 text-green-900"
                      : "text-slate-700 hover:bg-green-50 hover:text-green-800"
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              
              {/* Mobile Auth Buttons */}
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <SignedOut>
                  <SignInButton>
                    <button 
                      className="w-full bg-slate-100 text-slate-800 font-semibold py-3 rounded-lg hover:bg-slate-200 transition-colors"
                      onClick={() => setMenuOpen(false)}
                    >
                      Sign In
                    </button>
                  </SignInButton>
                  <SignUpButton>
                    <button 
                      className="w-full bg-gradient-to-r from-yellow-400 to-orange-400 text-slate-900 font-semibold py-3 rounded-lg hover:from-yellow-300 hover:to-orange-300 transition-all duration-200 shadow-md"
                      onClick={() => setMenuOpen(false)}
                    >
                      Sign Up
                    </button>
                  </SignUpButton>
                </SignedOut>

                <SignedIn>
                  <div className="flex justify-center pt-2">
                    <UserButton 
                      afterSignOutUrl="/"
                      appearance={{
                        elements: {
                          avatarBox: "w-10 h-10 ring-2 ring-green-200"
                        }
                      }}
                    />
                  </div>
                </SignedIn>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Spacer to prevent content from hiding under fixed navbar */}
      <div className="h-16"></div>
    </>
  );
}
