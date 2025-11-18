"use client";

import { FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

export function Footer() {
  return (
    <footer id= "contact" className="w-full bg-[#0b0a0c] dark:bg-neutral-900 border-t border-gray-200 dark:border-neutral-700 py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand & tagline */}
        <div>
          <div className="text-2xl font-extrabold text-[#F5F5F0] dark:text-white tracking-tight">
            eventaxis
          </div>
          <p className="text-sm mt-2 text-gray-400 dark:text-gray-300 max-w-xs">
            Inspiring Stories. Trending Ideas. 
            Your ultimate event management partner
          </p>
        </div>

        {/* Footer Links */}
        <div className="flex flex-col gap-2 text-sm text-gray-400 dark:text-gray-300">
          <h3 className="font-semibold mb-2 text-[#F5F5F0]">Quick Links</h3>
          <a href="/about" className="hover:text-[#251f1f] transition">About</a>
          <a href="/contact" className="hover:text-[#251f1f] transition">Contact</a>
          <a href="/privacy" className="hover:text-[#251f1f] transition">Privacy Policy</a>
          <a href="/terms" className="hover:text-[#251f1f] transition">Terms of Service</a>
        </div>

        {/* Social Icons and Email */}
        <div className="flex flex-col gap-4">
          <h3 className="font-semibold text-sm text-[#F5F5F0]]">Connect With Us</h3>
          <div className="flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
              className="text-gray-400 hover:text-[#100e0f] transition"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener"
              aria-label="Twitter"
              className="text-gray-500 hover:text-[#1DA1F2] transition"
            >
              <FaTwitter size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener"
              aria-label="LinkedIn"
              className="text-gray-500 hover:text-[#0077B5] transition"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            hello@eventaxis.com
          </span>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-10 text-center text-xs text-gray-300 dark:text-gray-300">
        &copy; {new Date().getFullYear()} <span className="font-medium text-[#F5F5F0]">eventaxis</span>. All rights reserved.
      </div>
    </footer>
  );
}