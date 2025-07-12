import React, { useState, useEffect } from 'react';
import { Search, Star, MapPin, Mail, Settings, Lock } from 'lucide-react';
import { Card } from '../common/Card';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { StarRating } from '../common/StarRating';
import { PasswordUpdateForm } from '../common/PasswordUpdateForm';
import { apiService } from '../../lib/api';
import { useAuth } from '../../hooks/useAuth';
import { StoreWithRating } from '../../types';

export const UserDashboard: React.FC = () => {
  const { user } = useAuth();
  const [stores, setStores] = useState<StoreWithRating[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedStore, setSelectedStore] = useState<StoreWithRating | null>(null);
  const [newRating, setNewRating] = useState(0);
  const [showPasswordUpdate, setShowPasswordUpdate] = useState(false);

  useEffect(() => {
    fetchStores();
  }, [user]);

  const fetchStores = async () => {
    try {
      const data = await apiService.getStores(user?.id);
      setStores(data);
    } catch (error) {
      console.error('Failed to fetch stores:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRateStore = async () => {
    if (!selectedStore || !user || newRating === 0) return;

    try {
      await apiService.submitRating(user.id, selectedStore.id, newRating);
      setShowRatingModal(false);
      setNewRating(0);
      fetchStores();
    } catch (error) {
      console.error('Failed to submit rating:', error);
    }
  };

  const filteredStores = stores.filter(store =>
    store.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    store.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.name}!</h1>
            <p className="text-gray-600 mt-2">Discover and rate amazing stores</p>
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

      <Card className="p-6">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search stores by name or address..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStores.map((store) => (
            <Card key={store.id} className="p-6" hover>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{store.name}</h3>
                  <div className="flex items-center space-x-2 mt-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{store.address}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <StarRating rating={store.average_rating} size="sm" />
                    <span className="text-sm text-gray-600">
                      ({store.total_ratings} reviews)
                    </span>
                  </div>
                </div>

                {store.user_rating && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <p className="text-sm font-medium text-blue-900">Your Rating:</p>
                    <StarRating rating={store.user_rating} size="sm" />
                  </div>
                )}

                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setSelectedStore(store);
                      setNewRating(store.user_rating || 0);
                      setShowRatingModal(true);
                    }}
                    className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                  >
                    {store.user_rating ? 'Update Rating' : 'Rate Store'}
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredStores.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No stores found matching your search.</p>
          </div>
        )}
      </Card>

      {showRatingModal && selectedStore && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Rate {selectedStore.name}</h3>
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-gray-600 mb-4">How would you rate this store?</p>
                <div className="flex justify-center">
                  <StarRating
                    rating={newRating}
                    size="lg"
                    interactive
                    onChange={setNewRating}
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  onClick={() => setShowRatingModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRateStore}
                  disabled={newRating === 0}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Rating
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {showPasswordUpdate && (
        <PasswordUpdateForm onClose={() => setShowPasswordUpdate(false)} />
      )}
    </div>
  );
};