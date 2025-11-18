"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/Components/ui/button";
import { User } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Services", href: "#services" },
  { label: "Venues", href: "#venues" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [manualOpen, setManualOpen] = useState(false); // ✅ track manual click
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
        setManualOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <motion.header
      initial={{ backgroundColor: "rgba(0,0,0,0)" }}
      animate={{
        backgroundColor: isScrolled ? "rgba(0,0,0,0.9)" : "rgba(0,0,0,0)",
        backdropFilter: isScrolled ? "blur(8px)" : "blur(0px)",
        borderBottom: isScrolled
          ? "1px solid rgba(255,255,255,0.1)"
          : "1px solid transparent",
      }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="fixed inset-x-0 top-0 z-50 text-white"
    >
      <div className="mx-auto flex items-center justify-between px-8 py-3 max-w-7xl">
        {/* Logo */}
        <Link href="#home" className="flex items-center space-x-2">
          <Image
            src="/logo/logon2.png"
            alt="EventKeepers Logo"
            width={190}
            height={48}
            className="object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-white font-medium relative group transition-colors"
            >
              <span className="group-hover:text-[#ff3366] transition-colors duration-300">
                {item.label}
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#ff3366] group-hover:w-full transition-all duration-300"></span>
            </Link>
          ))}

          {/* Book Event Button */}
          <Button
            asChild
            className="rounded-full bg-[#ff3366] hover:bg-[#e22957] text-white px-6 py-2 font-semibold"
          >
            <Link href="#book">Book Events</Link>
          </Button>

          {/* ✅ Profile Icon with Hover + Click fix */}
          <div
            className="relative ml-4"
            ref={profileRef}
            onMouseEnter={() => {
              if (!manualOpen) setProfileOpen(true);
            }}
            onMouseLeave={() => {
              if (!manualOpen) setProfileOpen(false);
            }}
          >
            <button
              className="p-2 rounded-full hover:bg-white/10 transition"
              onClick={() => {
                setManualOpen((prev) => !prev);
                setProfileOpen((prev) => !prev);
              }}
            >
              <User className="w-6 h-6 text-white" />
            </button>

            {(profileOpen || manualOpen) && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="absolute right-0 mt-2 w-40 bg-black/90 border border-gray-700 rounded-lg shadow-lg py-2 text-sm"
              >
                <Link
                  href="/signin"
                  className="block px-4 py-2 text-white hover:bg-[#ff3366]/80 transition"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="block px-4 py-2 text-white hover:bg-[#ff3366]/80 transition"
                >
                  Sign Up
                </Link>
              </motion.div>
            )}
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden inline-flex items-center p-2 text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle Menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-7 h-7"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-black/95 shadow-md border-t border-gray-700"
        >
          <div className="flex flex-col items-start px-6 py-4 space-y-3">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-white font-medium hover:text-[#ff3366]"
              >
                {item.label}
              </Link>
            ))}
            <Button
              asChild
              className="w-full rounded-full bg-[#cb254e] hover:bg-[#e22957] text-white py-2 font-semibold"
            >
              <Link href="#book">Book Events</Link>
            </Button>

            {/* Mobile Profile Options */}
            <div className="border-t border-gray-700 w-full pt-3">
              <Link
                href="/signin"
                className="block px-2 py-2 text-white hover:text-[#ff3366]"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="block px-2 py-2 text-white hover:text-[#ff3366]"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
