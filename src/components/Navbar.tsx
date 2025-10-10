import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-xl font-bold">
            Campus Events
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="hover:text-blue-200 transition">Home</Link>
            {user && <Link to="/dashboard" className="hover:text-blue-200 transition">Dashboard</Link>}
            {user && user.role === 'admin' && <Link to="/admin" className="hover:text-blue-200 transition">Admin Panel</Link>}
            
            {user ? (
              <div className="flex items-center space-x-4">
                <span>Welcome, {user.firstName}</span>
                <button 
                  onClick={handleLogout}
                  className="bg-blue-500 px-4 py-1 rounded hover:bg-blue-400 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link to="/login" className="bg-blue-500 px-4 py-1 rounded hover:bg-blue-400 transition">Login</Link>
                <Link to="/signup" className="bg-blue-500 px-4 py-1 rounded hover:bg-blue-400 transition">Create Account</Link>
              </div>
            )}
          </div>

          {/* No mobile toggle - show simplified links on small screens */}
          <div className="md:hidden" />
        </div>

        {/* Mobile links (no toggle) */}
        <div className="md:hidden pb-4">
          <Link to="/" className="block py-2 hover:text-blue-200">Home</Link>
          {user && <Link to="/dashboard" className="block py-2 hover:text-blue-200">Dashboard</Link>}
          {user && user.role === 'admin' && <Link to="/admin" className="block py-2 hover:text-blue-200">Admin Panel</Link>}
          {user ? (
            <div className="flex items-center space-x-2">
              <span>Welcome, {user.firstName}</span>
              <button 
                onClick={handleLogout}
                className="block w-full text-left py-2 hover:text-blue-200"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex space-x-2">
              <Link to="/login" className="block py-2 hover:text-blue-200">Login</Link>
              <Link to="/signup" className="block py-2 hover:text-blue-200">Create Account</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
