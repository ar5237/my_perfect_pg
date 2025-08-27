/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/app/contexts/AuthContext";
import { decryptToken } from "@/utils/secureToken";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const { logout } = useAuth();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Use useEffect to safely access localStorage on the client.
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    }
  }, []);

  const handleLogout = async () => {
    try {
      if (typeof window !== "undefined") {
        const token = decryptToken(localStorage.getItem("authToken") || "");
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/user-logout`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (!response.ok) {
          throw new Error("Logout failed!");
        }
        await response.json();
        localStorage.removeItem("isLoggedIn");
        logout();
        setIsLoggedIn(false);
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <Link href="/" className="flex items-center group">
            <div className="relative">
              <Image
                src="/logo.png"
                alt="Logo"
                width={40}
                height={40}
                className="rounded-full transform transition-all duration-300 group-hover:scale-110"
              />
              <div className="absolute -inset-1 rounded-full bg-blue-500/20 scale-0 group-hover:scale-100 transition-transform duration-300" />
            </div>
            <span className="ml-3 text-2xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              My Perfect PG
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="group relative font-medium text-gray-700 transition-colors duration-200 hover:text-blue-500"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="group relative font-medium text-gray-700 transition-colors duration-200 hover:text-blue-500"
            >
              About Us
            </Link>
            <Link
              href="/searchpg"
              className="group relative font-medium text-gray-700 transition-colors duration-200 hover:text-blue-500"
            >
              Search
            </Link>
            <Link
              href="/nearbypg"
              className="group relative font-medium text-gray-700 transition-colors duration-200 hover:text-blue-500"
            >
              Nearby PGs
            </Link>
            <Link
              href="/profile"
              className="group relative font-medium text-gray-700 transition-colors duration-200 hover:text-blue-500"
            >
              Profile
            </Link>
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-full bg-blue-500 text-white font-medium transform transition-all duration-300 hover:bg-blue-600 hover:scale-105 hover:shadow-lg active:scale-95"
              >
                Logout
              </button>
            ) : (
              <Link
                href="/login"
                className="px-4 py-2 rounded-full bg-blue-500 text-white font-medium transform transition-all duration-300 hover:bg-blue-600 hover:scale-105 hover:shadow-lg active:scale-95"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              aria-label="Open Menu"
            >
              {isMobileMenuOpen ? (
                <FiX className="w-6 h-6" />
              ) : (
                <FiMenu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
            <div className="px-4 pt-2 pb-4 space-y-2">
              <Link
                href="/"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                onClick={closeMobileMenu}
              >
                Home
              </Link>
              <Link
                href="/about"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                onClick={closeMobileMenu}
              >
                About Us
              </Link>
              <Link
                href="/searchpg"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                onClick={closeMobileMenu}
              >
                Search
              </Link>
              <Link
                href="/nearbypg"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                onClick={closeMobileMenu}
              >
                Nearby PGs
              </Link>
              <Link
                href="/profile"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                onClick={closeMobileMenu}
              >
                Profile
              </Link>
              <div className="pt-4 border-t border-gray-200">
                {isLoggedIn ? (
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left rounded-full bg-blue-500 text-white font-medium hover:bg-blue-600"
                  >
                    Logout
                  </button>
                ) : (
                  <Link
                    href="/login"
                    className="block px-4 py-2 text-center rounded-full bg-blue-500 text-white font-medium hover:bg-blue-600"
                    onClick={closeMobileMenu}
                  >
                    Login
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
