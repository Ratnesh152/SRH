import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../../config';

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [hrList, setHrList] = useState([]);
  const [formData, setFormData] = useState({ username: '', email: '', password: '', role: 'hr' });
  const [editingHR, setEditingHR] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user_admin');
    if (!userData) {
      navigate('/login');
      return;
    }
    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'admin') {
      navigate('/login');
      return;
    }
    setUser(parsedUser);
    fetchHRList();
  }, [navigate]);

  const fetchHRList = async () => {
    try {
      const token = localStorage.getItem('token_admin');
      const res = await fetch(`${API_URL}/users`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) setHrList(data);
    } catch (error) {
      console.error('Error fetching HR list:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token_admin');
      if (editingHR) {
        const res = await fetch(`${API_URL}/users/${editingHR._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        });
        const data = await res.json();
        if (res.ok) {
          alert('HR updated successfully');
          setFormData({ username: '', email: '', password: '' });
          setShowForm(false);
          setEditingHR(null);
          fetchHRList();
        } else {
          alert(data.message);
        }
      } else {
        const res = await fetch(`${API_URL}/users/create`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        });
        const data = await res.json();
        if (res.ok) {
          alert('HR created successfully');
          setFormData({ username: '', email: '', password: '' });
          setShowForm(false);
          fetchHRList();
        } else {
          alert(data.message);
        }
      }
    } catch (error) {
      alert('Error saving HR');
    }
  };

  const handleEdit = (hr) => {
    setEditingHR(hr);
    setFormData({ username: hr.username, email: hr.email, password: '', role: hr.role });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this HR?')) return;
    try {
      const token = localStorage.getItem('token_admin');
      const res = await fetch(`${API_URL}/users/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        alert('HR deleted successfully');
        fetchHRList();
      } else {
        alert('Failed to delete HR');
      }
    } catch (error) {
      alert('Error deleting HR');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token_admin');
    localStorage.removeItem('user_admin');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="/images/logo.png" alt="Logo" className="w-12 h-12" />
            <h1 className="text-2xl font-bold text-primary">Admin Dashboard</h1>
          </div>
          <button onClick={handleLogout} className="btn btn-primary">Logout</button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Welcome, {user.username}!</h2>
          <p className="text-gray-600">Email: {user.email}</p>
          <p className="text-gray-600">Role: {user.role}</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">User Management</h3>
            <button onClick={() => { setShowForm(!showForm); setEditingHR(null); setFormData({ username: '', email: '', password: '', role: 'hr' }); }} className="btn btn-primary">
              {showForm ? 'Cancel' : 'Create User'}
            </button>
          </div>

          {showForm && (
            <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input
                  type="text"
                  placeholder="Username"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="px-4 py-2 border rounded"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="px-4 py-2 border rounded"
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="px-4 py-2 border rounded"
                  required
                />
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="px-4 py-2 border rounded"
                  required
                >
                  <option value="hr">HR</option>
                  <option value="enquiry_manager">Enquiry Manager</option>
                </select>
              </div>
              <button type="submit" className="mt-4 btn btn-primary">{editingHR ? 'Update User' : 'Create User'}</button>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left">Username</th>
                  <th className="px-4 py-2 text-left">Email</th>
                  <th className="px-4 py-2 text-left">Role</th>
                  <th className="px-4 py-2 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {hrList.map((hr) => (
                  <tr key={hr._id} className="border-t">
                    <td className="px-4 py-2">{hr.username}</td>
                    <td className="px-4 py-2">{hr.email}</td>
                    <td className="px-4 py-2">{hr.role}</td>
                    <td className="px-4 py-2 text-center">
                      <button onClick={() => handleEdit(hr)} className="bg-blue-500 text-white px-3 py-1 rounded text-sm mr-2 hover:bg-blue-600">Edit</button>
                      <button onClick={() => handleDelete(hr._id)} className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
