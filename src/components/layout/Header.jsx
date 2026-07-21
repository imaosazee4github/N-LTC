import { signOut } from 'firebase/auth';
import { auth } from '../../firebase';
import { useAuth } from '../../hooks/useAuth';

export function Header() {
  const { user } = useAuth();

  const handleSignOut = async () => {
    console.log("Sign out button clicked");
    try {
      await signOut(auth);
      console.log('✅ User signed out');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  return (
    <header className="px-8 py-6 border-b border-gray-200 flex justify-between items-center bg-white">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-xl">
          <i className="fas fa-chess-queen">LTC</i>
        </div>
        <h1 className="text-xl font-bold tracking-tight text-gray-900">
          Council<span className="text-indigo-500">Prioritizer</span>
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <button className="w-10 h-10 rounded-full border border-gray-200 bg-white text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-all">
          <i className="fas fa-bell"></i>
        </button>
        {user && (
          <div className="flex items-center gap-3 pl-1 pr-3 py-1 bg-gray-50 rounded-full border border-gray-200">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
              {user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}
            </div>
            <span className="text-sm font-medium text-gray-700 hidden sm:inline">
              {user.displayName || user.email}
            </span>
        
            <button
  onClick={() => {
    alert("Button clicked");
    console.log("Button clicked");
    handleSignOut();
  }}
  className="text-gray-400 hover:text-gray-600 text-sm ml-1"
  title="Sign Out"
>
  <i className="fas fa-sign-out-alt"></i>
  <span>Sign Out</span>
</button>
          </div>
        )}
      </div>
    </header>
  );
}