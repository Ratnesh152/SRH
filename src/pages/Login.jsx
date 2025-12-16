import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../config';

export default function Login() {
  const [credentials, setCredentials] = useState({ username: '', password: '', role: 'student' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials)
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem(`token_${data.user.role}`, data.token);
        localStorage.setItem(`user_${data.user.role}`, JSON.stringify(data.user));
        
        if (data.user.role === 'admin') navigate('/admin/dashboard');
        else if (data.user.role === 'student') navigate('/student/dashboard');
        else if (data.user.role === 'faculty') navigate('/faculty/dashboard');
        else if (data.user.role === 'hr') navigate('/hr/dashboard');
        else if (data.user.role === 'enquiry_manager') navigate('/enquiry-manager/dashboard');
        else navigate('/');
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError('Connection error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-primary">Login Portal</h2>
          <p className="text-gray-600 mt-2">Access your account</p>
        </div>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* <div className="bg-yellow-50 border border-yellow-300 text-yellow-800 px-4 py-3 rounded mb-4 text-sm">
          ⚠️ Note: Logging in will logout any other open sessions for this role.
        </div> */}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <input 
              type="text" 
              value={credentials.username} 
              onChange={(e) => setCredentials({...credentials, username: e.target.value})} 
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" 
              required 
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input 
              type="password" 
              value={credentials.password} 
              onChange={(e) => setCredentials({...credentials, password: e.target.value})} 
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" 
              required 
              disabled={loading}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary w-full"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}