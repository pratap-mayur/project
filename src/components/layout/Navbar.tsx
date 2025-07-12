import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import { LogOut, User, Settings, Home, Lock } from 'lucide-react';
import { PasswordUpdateForm } from '../common/PasswordUpdateForm';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const [showPasswordUpdate, setShowPasswordUpdate] = React.useState(false);

  const getRoleDisplay = (role: string) => {
    switch (role) {
      case 'admin':
        return 'System Administrator';
      case 'store_owner':
        return 'Store Owner';
      case 'user':
        return 'User';
      default:
        return role;
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Home className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">StoreRate</h1>
              <p className="text-xs text-gray-500">{getRoleDisplay(user?.role || '')}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-900">{user?.name}</span>
            </div>
            
            {(user?.role === 'user' || user?.role === 'store_owner') && (
              <button
                onClick={() => setShowPasswordUpdate(true)}
                className="inline-flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <Lock className="w-4 h-4" />
                <span>Change Password</span>
              </button>
            )}
            
            <button
              onClick={logout}
              className="inline-flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
      
      {showPasswordUpdate && (
        <PasswordUpdateForm onClose={() => setShowPasswordUpdate(false)} />
      )}
    </nav>
  );
};