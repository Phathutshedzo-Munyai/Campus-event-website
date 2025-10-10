import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Check if email ends with @uwc.ac.za
    if (!email.endsWith('@uwc.ac.za')) {
      setError('Please use your email address (@uwc.ac.za)');
      return;
    }

    // Check if password is not empty
    if (!password) {
      setError('Please enter your password');
      return;
    }

    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError((err as Error).message);
    }
  };

  // On component mount, check if user chose remember me
  useEffect(() => {
    const remembered = localStorage.getItem('rememberedUser');
    if (remembered) {
      const { email, password } = JSON.parse(remembered);
      setEmail(email);
      setPassword(password);
      setRememberMe(true);
    }
  }, []);

  return (
    <div className="min-h-screen bg-cover bg-center flex flex-col items-center justify-center" style={{backgroundImage: 'url(https://images.pexels.com/photos/207691/pexels-photo-207691.jpeg)'}}>
      <div className="w-full max-w-md px-4 py-8">
  <div className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">UWC Login</h2>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">UWC Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="yourname@uwc.ac.za"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <p className="text-sm text-gray-500 mt-1">Must end with @uwc.ac.za</p>
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="mb-6 flex items-center">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="mr-2"
              />
              <label htmlFor="rememberMe" className="text-gray-700 select-none">Remember Me</label>
            </div>
            
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Login 
            </button>
          </form>

          {/* Demo credentials hint */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Demo:</strong> Use any email ending with <code>@uwc.ac.za</code><br/>
              <strong>Examples:</strong> student@uwc.ac.za, staff@uwc.ac.za, admin@uwc.ac.za
            </p>
          </div>

          {/* Sign up link */}
          <div className="mt-4 text-center">
            <p className="text-gray-600">
              Don't have an account? <a href="/signup" className="text-blue-600 hover:underline">Sign up</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
