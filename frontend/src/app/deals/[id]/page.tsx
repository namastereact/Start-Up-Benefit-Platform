'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Calendar, Tag, TrendingUp, ExternalLink, CheckCircle, Clock, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import { dealsService, Deal } from '@/lib/deals';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function DealDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [deal, setDeal] = useState<Deal | null>(null);
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(false);

  useEffect(() => {
    if (params.id) {
      fetchDeal(params.id as string);
    }
  }, [params.id]);

  const fetchDeal = async (id: string) => {
    try {
      const dealData = await dealsService.getDeal(id);
      setDeal(dealData);
    } catch (error) {
      console.error('Failed to fetch deal:', error);
      toast.error('Deal not found');
      router.push('/deals');
    } finally {
      setLoading(false);
    }
  };

  const handleClaimDeal = async () => {
    if (!user) {
      toast.error('Please login to claim deals');
      router.push('/auth/login');
      return;
    }

    if (!deal) return;

    setClaiming(true);
    try {
      await dealsService.claimDeal(deal._id);
      toast.success('Deal claimed successfully!');
      // Refresh deal data
      fetchDeal(deal._id);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to claim deal');
    } finally {
      setClaiming(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!deal) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Deal not found</h1>
          <Button onClick={() => router.push('/deals')}>
            Back to Deals
          </Button>
        </div>
      </div>
    );
  }

  const isExpired = new Date(deal.validUntil) < new Date();
  const daysLeft = Math.ceil((new Date(deal.validUntil).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
  const isAvailable = !isExpired && (!deal.maxClaims || deal.totalClaims < deal.maxClaims);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <Card className="p-8 mb-8">
                {/* Header */}
                <div className="mb-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        {deal.title}
                      </h1>
                      <p className="text-xl text-gray-600">{deal.company}</p>
                    </div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 capitalize">
                      {deal.category}
                    </span>
                  </div>

                  {/* Pricing */}
                  <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 mb-6">
                    <div className="flex items-center space-x-4 mb-2">
                      <span className="text-4xl font-bold text-green-600">
                        ${deal.discountedPrice}
                      </span>
                      <span className="text-2xl text-gray-500 line-through">
                        ${deal.originalPrice}
                      </span>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-lg font-medium bg-green-100 text-green-800">
                        {deal.discountPercentage}% OFF
                      </span>
                    </div>
                    <div className="flex items-center text-lg text-gray-700">
                      <TrendingUp className="w-5 h-5 mr-2" />
                      You save ${deal.originalPrice - deal.discountedPrice}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-8">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">About this deal</h2>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {deal.description}
                  </p>
                </div>

                {/* Eligibility Conditions */}
                {deal.eligibilityConditions && deal.eligibilityConditions.length > 0 && (
                  <div className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">Eligibility</h2>
                    <ul className="space-y-2">
                      {deal.eligibilityConditions.map((condition, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{condition}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Claim Instructions */}
                <div className="mb-8">
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">How to claim</h2>
                  <div className="bg-blue-50 rounded-lg p-6">
                    <p className="text-gray-700">{deal.claimInstructions}</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-24">
                {/* Deal Stats */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-5 h-5 mr-3" />
                    <div>
                      <div className="font-medium">
                        {isExpired ? 'Expired' : `${daysLeft} days left`}
                      </div>
                      <div className="text-sm text-gray-500">
                        Valid until {new Date(deal.validUntil).toLocaleDateString()}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center text-gray-600">
                    <Users className="w-5 h-5 mr-3" />
                    <div>
                      <div className="font-medium">{deal.totalClaims} claimed</div>
                      {deal.maxClaims && (
                        <div className="text-sm text-gray-500">
                          {deal.maxClaims - deal.totalClaims} remaining
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center text-gray-600">
                    <Tag className="w-5 h-5 mr-3" />
                    <div>
                      <div className="font-medium capitalize">{deal.category}</div>
                      <div className="text-sm text-gray-500">Category</div>
                    </div>
                  </div>
                </div>

                {/* Claim Button */}
                <Button
                  onClick={handleClaimDeal}
                  loading={claiming}
                  disabled={!isAvailable}
                  className="w-full mb-4"
                  size="lg"
                >
                  {isExpired ? 'Deal Expired' : 
                   !isAvailable ? 'No Longer Available' : 
                   'Claim This Deal'}
                </Button>

                {/* Partner Info */}
                {deal.partnerInfo && (
                  <div className="border-t pt-6">
                    <h3 className="font-semibold text-gray-900 mb-3">Partner Information</h3>
                    <div className="space-y-2">
                      {deal.partnerInfo.website && (
                        <a
                          href={deal.partnerInfo.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-blue-600 hover:text-blue-700 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Visit Website
                        </a>
                      )}
                      {deal.partnerInfo.contactEmail && (
                        <div className="text-sm text-gray-600">
                          Contact: {deal.partnerInfo.contactEmail}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}