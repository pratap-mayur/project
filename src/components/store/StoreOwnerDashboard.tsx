import React, { useState, useEffect } from 'react';
import { Star, Users, TrendingUp, Calendar, Settings } from 'lucide-react';
import { Card } from '../common/Card';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { StarRating } from '../common/StarRating';
import { PasswordUpdateForm } from '../common/PasswordUpdateForm';
import { apiService } from '../../lib/api';
import { useAuth } from '../../hooks/useAuth';
import { Rating, Store } from '../../types';

export const StoreOwnerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [store, setStore] = useState<Store | null>(null);
  const [ratings, setRatings] = useState<Rating[]>([]);
  const [loading, setLoading] = useState(true);
  const [showPasswordUpdate, setShowPasswordUpdate] = useState(false);

  useEffect(() => {
    fetchStoreData();
  }, [user]);

  const fetchStoreData = async () => {
    try {
      // In a real app, you'd fetch the store owned by this user
      const stores = await apiService.getStores();
      const userStore = stores.find(s => s.owner_id === user?.id);
      
      if (userStore) {
        setStore(userStore);
        const storeRatings = await apiService.getStoreRatings(userStore.id);
        setRatings(storeRatings);
      }
    } catch (error) {
      console.error('Failed to fetch store data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!store) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No store found for your account.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Store Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage your store: {store.name}</p>
          </div>
          
          <button
            onClick={() => setShowPasswordUpdate(true)}
            className="inline-flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Settings className="w-4 h-4" />
            <span>Account Settings</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Star className="w-8 h-8 text-yellow-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {store.average_rating.toFixed(1)}
              </p>
              <p className="text-gray-600">Average Rating</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{store.total_ratings}</p>
              <p className="text-gray-600">Total Reviews</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-emerald-100 rounded-lg">
              <TrendingUp className="w-8 h-8 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {ratings.filter(r => r.rating >= 4).length}
              </p>
              <p className="text-gray-600">High Ratings</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Reviews</h2>
        <div className="space-y-4">
          {ratings.map((rating) => (
            <div key={rating.id} className="border-b border-gray-100 pb-4 last:border-b-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <Users className="w-4 h-4 text-gray-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{rating.user?.name}</p>
                    <p className="text-sm text-gray-500">{rating.user?.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <StarRating rating={rating.rating} size="sm" />
                  <span className="text-sm text-gray-500">
                    {new Date(rating.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {ratings.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No reviews yet for your store.</p>
          </div>
        )}
      </Card>
      
      {showPasswordUpdate && (
        <PasswordUpdateForm onClose={() => setShowPasswordUpdate(false)} />
      )}
    </div>
  );
};