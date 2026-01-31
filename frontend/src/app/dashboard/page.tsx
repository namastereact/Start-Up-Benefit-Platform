'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Calendar, TrendingUp, Package, Clock, CheckCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { dealsService } from '@/lib/deals';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

interface ClaimedDeal {
  _id: string;
  deal: {
    _id: string;
    title: string;
    company: string;
    category: string;
    discountedPrice: number;
    originalPrice: number;
    discountPercentage: number;
  };
  claimedAt: string;
  status: 'pending' | 'approved' | 'used';
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [claimedDeals, setClaimedDeals] = useState<ClaimedDeal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchClaimedDeals();
    }
  }, [user]);

  const fetchClaimedDeals = async () => {
    try {
      const deals = await dealsService.getUserClaimedDeals();
      setClaimedDeals(deals);
    } catch (error) {
      console.error('Failed to fetch claimed deals:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please login to access dashboard</h1>
          <Link href="/auth/login">
            <Button>Login</Button>
          </Link>
        </div>
      </div>
    );
  }

  const totalSavings = claimedDeals.reduce((total, claim) => {
    return total + (claim.deal.originalPrice - claim.deal.discountedPrice);
  }, 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'approved': return 'bg-green-100 text-green-800';
      case 'used': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'approved': return <CheckCircle className="w-4 h-4" />;
      case 'used': return <Package className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Welcome back, {user.name}!
            </h1>
            <p className="text-xl text-gray-600">
              Here's your startup deals dashboard
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6">
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-blue-100 mr-4">
                  <Package className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Claimed Deals</p>
                  <p className="text-2xl font-bold text-gray-900">{claimedDeals.length}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-green-100 mr-4">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Savings</p>
                  <p className="text-2xl font-bold text-gray-900">${totalSavings.toLocaleString()}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-purple-100 mr-4">
                  <User className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Account Type</p>
                  <p className="text-2xl font-bold text-gray-900 capitalize">
                    {user.userType.replace('-', ' ')}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Profile Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <Card className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Profile Information</h2>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">Name</label>
                  <p className="text-gray-900">{user.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Email</label>
                  <p className="text-gray-900">{user.email}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">User Type</label>
                  <p className="text-gray-900 capitalize">{user.userType.replace('-', ' ')}</p>
                </div>
                {user.company && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">Company</label>
                    <p className="text-gray-900">{user.company}</p>
                  </div>
                )}
              </div>
            </Card>

            <div className="lg:col-span-2">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Link href="/deals">
                    <Button className="w-full" size="lg">
                      Browse New Deals
                    </Button>
                  </Link>
                  <Link href="/deals?category=software">
                    <Button variant="outline" className="w-full" size="lg">
                      Software Deals
                    </Button>
                  </Link>
                  <Link href="/deals?category=marketing">
                    <Button variant="outline" className="w-full" size="lg">
                      Marketing Tools
                    </Button>
                  </Link>
                  <Link href="/deals?category=design">
                    <Button variant="outline" className="w-full" size="lg">
                      Design Resources
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>

          {/* Claimed Deals */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Your Claimed Deals</h2>
              <Link href="/deals">
                <Button variant="outline">Browse More Deals</Button>
              </Link>
            </div>

            {loading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-20 bg-gray-200 rounded-lg"></div>
                  </div>
                ))}
              </div>
            ) : claimedDeals.length > 0 ? (
              <div className="space-y-4">
                {claimedDeals.map((claim) => (
                  <motion.div
                    key={claim._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-semibold text-gray-900">{claim.deal.title}</h3>
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(claim.status)}`}>
                            {getStatusIcon(claim.status)}
                            <span className="ml-1 capitalize">{claim.status}</span>
                          </span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>{claim.deal.company}</span>
                          <span className="capitalize">{claim.deal.category}</span>
                          <span className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {new Date(claim.claimedAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-semibold text-green-600">
                          ${claim.deal.discountedPrice}
                        </div>
                        <div className="text-sm text-gray-500 line-through">
                          ${claim.deal.originalPrice}
                        </div>
                        <div className="text-xs text-green-600">
                          {claim.deal.discountPercentage}% OFF
                        </div>
                      </div>
                    </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No deals claimed yet</h3>
                <p className="text-gray-600 mb-6">Start exploring our exclusive deals to save money on startup tools.</p>
                <Link href="/deals">
                  <Button>Browse Deals</Button>
                </Link>
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
}