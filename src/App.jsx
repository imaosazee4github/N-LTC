import { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { Login } from './components/auth/Login';
import { SignUp } from './components/auth/SignUp';
import { Header } from './components/layout/Header';
import { PhaseBanner } from './components/layout/PhaseBanner';
import { TopicList } from './components/topics/TopicList';

function App() {
  const { user, loading } = useAuth();
  const [showSignUp, setShowSignUp] = useState(false);

  console.log('📱 App state:', { user: user?.email, loading });
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    if (showSignUp) {
      return <SignUp onSwitchToLogin={() => setShowSignUp(false)} />;
    }
    return <Login onSwitchToSignUp={() => setShowSignUp(true)} />;
  }

  return (
    <div className="min-h-screen bg-gray-100 py-6 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
        <Header />
        <PhaseBanner />
        <TopicList />
        
        {/* Footer */}
        <div className="px-8 py-4 border-t border-gray-200 flex justify-between items-center flex-wrap gap-2 text-xs text-gray-400">
          <span>
            <i className="fas fa-info-circle mr-1"></i> Top 10 topics will be discussed in Friday's council meeting
          </span>
          <span>
            <i className="fas fa-sync-alt mr-1"></i> Next cycle opens Saturday 6am
          </span>
        </div>
      </div>
    </div>
  );
}

export default App;