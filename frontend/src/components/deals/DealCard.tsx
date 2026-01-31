'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, Tag, TrendingUp } from 'lucide-react';
import { Deal } from '@/lib/deals';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

interface DealCardProps {
  deal: Deal;
}

export function DealCard({ deal }: DealCardProps) {
  const isExpired = new Date(deal.validUntil) < new Date();
  const daysLeft = Math.ceil((new Date(deal.validUntil).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="overflow-hidden h-full flex flex-col" hover>
        {/* Deal Header */}
        <div className="p-6 flex-1">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                {deal.title}
              </h3>
              <p className="text-gray-600 text-sm mb-3">{deal.company}</p>
            </div>
            <div className="ml-4">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
                {deal.category}
              </span>
            </div>
          </div>

          <p className="text-gray-700 mb-4 line-clamp-3">
            {deal.description}
          </p>

          {/* Pricing */}
          <div className="mb-4">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-2xl font-bold text-green-600">
                ${deal.discountedPrice}
              </span>
              <span className="text-lg text-gray-500 line-through">
                ${deal.originalPrice}
              </span>
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                {deal.discountPercentage}% OFF
              </span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <TrendingUp className="w-4 h-4 mr-1" />
              Save ${deal.originalPrice - deal.discountedPrice}
            </div>
          </div>

          {/* Deal Info */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="w-4 h-4 mr-2" />
              {isExpired ? (
                <span className="text-red-600">Expired</span>
              ) : (
                <span>
                  {daysLeft > 0 ? `${daysLeft} days left` : 'Expires today'}
                </span>
              )}
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Tag className="w-4 h-4 mr-2" />
              {deal.totalClaims} claimed
              {deal.maxClaims && ` of ${deal.maxClaims}`}
            </div>
          </div>
        </div>

        {/* Deal Footer */}
        <div className="p-6 pt-0">
          <Link href={`/deals/${deal._id}`}>
            <Button 
              className="w-full" 
              disabled={isExpired || (deal.maxClaims && deal.totalClaims >= deal.maxClaims)}
            >
              {isExpired ? 'Expired' : 'View Deal'}
            </Button>
          </Link>
        </div>
      </Card>
    </motion.div>
  );
}