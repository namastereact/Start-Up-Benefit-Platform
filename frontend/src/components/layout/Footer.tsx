'use client';

import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-blue-400 mb-4">StartupDeals</h3>
            <p className="text-gray-300 mb-4">
              Exclusive deals and benefits for startup founders, early-stage teams, and indie hackers.
              Save money on the tools you need to grow your business.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/deals" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Browse Deals
                </Link>
              </li>
              <li>
                <Link href="/auth/register" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Sign Up
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/deals?category=software" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Software
                </Link>
              </li>
              <li>
                <Link href="/deals?category=marketing" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Marketing
                </Link>
              </li>
              <li>
                <Link href="/deals?category=design" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Design
                </Link>
              </li>
              <li>
                <Link href="/deals?category=hosting" className="text-gray-300 hover:text-blue-400 transition-colors">
                  Hosting
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2026 StartupDeals. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}