import React, { useState } from 'react';
import { AuthContext, useAuthProvider } from './hooks/useAuth';
import { Layout } from './components/layout/Layout';
import { LoginForm } from './components/auth/LoginForm';
import { RegisterForm } from './components/auth/RegisterForm';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { UserDashboard } from './components/user/UserDashboard';
import { StoreOwnerDashboard } from './components/store/StoreOwnerDashboard';
import { LoadingSpinner } from './components/common/LoadingSpinner';

function App() {
  const authProvider = useAuthProvider();
  const [showRegister, setShowRegister] = useState(false);

  if (authProvider.loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <AuthContext.Provider value={authProvider}>
      <Layout>
        {!authProvider.user ? (
          <div className="min-h-screen flex items-center justify-center py-12">
            {showRegister ? (
              <RegisterForm onSwitchToLogin={() => setShowRegister(false)} />
            ) : (
              <LoginForm onSwitchToRegister={() => setShowRegister(true)} />
            )}
          </div>
        ) : (
          <div className="py-8">
            {authProvider.user.role === 'admin' && <AdminDashboard />}
            {authProvider.user.role === 'user' && <UserDashboard />}
            {authProvider.user.role === 'store_owner' && <StoreOwnerDashboard />}
          </div>
        )}
      </Layout>
    </AuthContext.Provider>
  );
}

export default App;