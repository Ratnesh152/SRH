import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../../config';

export default function EnquiryManagerDashboard() {
  const [user, setUser] = useState(null);
  const [enquiryList, setEnquiryList] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [editingEnquiry, setEditingEnquiry] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', phone: '', courseInterested: '', qualification: '', address: '', status: 'pending', notes: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user_enquiry_manager');
    if (!userData) {
      navigate('/login');
      return;
    }
    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'enquiry_manager') {
      navigate('/login');
      return;
    }
    setUser(parsedUser);
    fetchEnquiries();
  }, [navigate]);

  const fetchEnquiries = async () => {
    try {
      const token = localStorage.getItem('token_enquiry_manager');
      const res = await fetch(`${API_URL}/admission-enquiry`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setEnquiryList(data);
      }
    } catch (error) {
      console.error('Error fetching enquiries:', error);
    }
  };

  const handleEditClick = (enquiry) => {
    setEditingEnquiry(enquiry._id);
    setEditForm({
      name: enquiry.name,
      phone: enquiry.phone,
      courseInterested: enquiry.courseInterested || '',
      qualification: enquiry.qualification || '',
      address: enquiry.address || '',
      status: enquiry.status || 'pending',
      notes: enquiry.notes || ''
    });
  };

  const handleEnquiryUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token_enquiry_manager');
      const res = await fetch(`${API_URL}/admission-enquiry/${editingEnquiry}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(editForm)
      });
      if (res.ok) {
        alert('Enquiry updated successfully');
        setEditingEnquiry(null);
        fetchEnquiries();
      }
    } catch (error) {
      alert('Error updating enquiry');
    }
  };



  const handleLogout = () => {
    localStorage.removeItem('token_enquiry_manager');
    localStorage.removeItem('user_enquiry_manager');
    navigate('/login');
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const filteredEnquiries = (filterStatus === 'all' 
    ? enquiryList 
    : enquiryList.filter(e => (e.status || 'pending') === filterStatus)
  ).sort((a, b) => {
    let aVal, bVal;
    if (sortBy === 'date') {
      aVal = new Date(a.createdAt);
      bVal = new Date(b.createdAt);
    } else if (sortBy === 'status') {
      aVal = a.status || 'pending';
      bVal = b.status || 'pending';
    } else if (sortBy === 'courseInterested') {
      aVal = a.courseInterested || '';
      bVal = b.courseInterested || '';
    } else if (sortBy === 'qualification') {
      aVal = a.qualification || '';
      bVal = b.qualification || '';
    }
    if (sortOrder === 'asc') {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });

  const stats = {
    total: enquiryList.length,
    pending: enquiryList.filter(e => (e.status || 'pending') === 'pending').length,
    contacted: enquiryList.filter(e => e.status === 'contacted').length,
    admitted: enquiryList.filter(e => e.status === 'admitted').length,
    rejected: enquiryList.filter(e => e.status === 'rejected').length
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img src="/images/logo.png" alt="Logo" className="w-12 h-12" />
            <div>
              <h1 className="text-2xl font-bold text-primary">Enquiry Manager Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome, {user.username}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="btn btn-primary">Logout</button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-600 text-sm">Total Enquiries</p>
            <p className="text-3xl font-bold text-blue-600">{stats.total}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-600 text-sm">Pending</p>
            <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-600 text-sm">Contacted</p>
            <p className="text-3xl font-bold text-purple-600">{stats.contacted}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-600 text-sm">Admitted</p>
            <p className="text-3xl font-bold text-green-600">{stats.admitted}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-600 text-sm">Rejected</p>
            <p className="text-3xl font-bold text-red-600">{stats.rejected}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">Admission Enquiries ({filteredEnquiries.length})</h3>
            <select 
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border rounded"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="contacted">Contacted</option>
              <option value="admitted">Admitted</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          {editingEnquiry ? (
            <form onSubmit={handleEnquiryUpdate} className="bg-gray-50 p-6 rounded-lg">
              <h4 className="text-lg font-semibold mb-4">Edit Enquiry</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input type="text" placeholder="Name" value={editForm.name} className="px-4 py-2 border rounded bg-gray-100" disabled />
                <input type="tel" placeholder="Phone" value={editForm.phone} className="px-4 py-2 border rounded bg-gray-100" disabled />
                <select value={editForm.courseInterested} onChange={(e) => setEditForm({ ...editForm, courseInterested: e.target.value })} className="px-4 py-2 border rounded">
                  <option value="">Select Course Interested</option>
                  <option value="B.SC. NURSING">B.SC. NURSING</option>
                  <option value="G.N.M.">G.N.M.</option>
                  <option value="A.N.M.">A.N.M.</option>
                  <option value="D.OPTO.">D.OPTO.</option>
                  <option value="M.SC. NURSING">M.SC. NURSING</option>
                  <option value="POST B.SC. NURSING">POST B.SC. NURSING</option>
                </select>
                <input type="text" placeholder="Qualification" value={editForm.qualification} onChange={(e) => setEditForm({ ...editForm, qualification: e.target.value })} className="px-4 py-2 border rounded" />
                <select value={editForm.status} onChange={(e) => setEditForm({ ...editForm, status: e.target.value })} className="px-4 py-2 border rounded" required>
                  <option value="pending">Pending</option>
                  <option value="contacted">Contacted</option>
                  <option value="admitted">Admitted</option>
                  <option value="rejected">Rejected</option>
                </select>
                <textarea placeholder="Address" value={editForm.address} onChange={(e) => setEditForm({ ...editForm, address: e.target.value })} className="px-4 py-2 border rounded md:col-span-2" rows="2"></textarea>
                <textarea placeholder="Notes" value={editForm.notes} onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })} className="px-4 py-2 border rounded md:col-span-2" rows="3"></textarea>
              </div>
              <div className="flex gap-2">
                <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Save</button>
                <button type="button" onClick={() => setEditingEnquiry(null)} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">Cancel</button>
              </div>
            </form>
          ) : filteredEnquiries.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No enquiries found</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 text-left">Name</th>
                    <th className="px-4 py-2 text-left">Phone</th>
                    <th className="px-4 py-2 text-left cursor-pointer hover:bg-gray-200" onClick={() => handleSort('courseInterested')}>
                      Course Interested {sortBy === 'courseInterested' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </th>
                    <th className="px-4 py-2 text-left cursor-pointer hover:bg-gray-200" onClick={() => handleSort('qualification')}>
                      Qualification {sortBy === 'qualification' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </th>
                    <th className="px-4 py-2 text-left cursor-pointer hover:bg-gray-200" onClick={() => handleSort('status')}>
                      Status {sortBy === 'status' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </th>
                    <th className="px-4 py-2 text-left cursor-pointer hover:bg-gray-200" onClick={() => handleSort('date')}>
                      Date {sortBy === 'date' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </th>
                    <th className="px-4 py-2 text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEnquiries.map((enquiry) => (
                    <tr key={enquiry._id} className="border-t hover:bg-gray-50">
                      <td className="px-4 py-2">{enquiry.name}</td>
                      <td className="px-4 py-2">{enquiry.phone}</td>
                      <td className="px-4 py-2">{enquiry.courseInterested || '-'}</td>
                      <td className="px-4 py-2">{enquiry.qualification || '-'}</td>
                      <td className="px-4 py-2">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          enquiry.status === 'admitted' ? 'bg-green-100 text-green-800' :
                          enquiry.status === 'contacted' ? 'bg-purple-100 text-purple-800' :
                          enquiry.status === 'rejected' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {enquiry.status || 'pending'}
                        </span>
                      </td>
                      <td className="px-4 py-2 text-sm">{new Date(enquiry.createdAt).toLocaleDateString()}</td>
                      <td className="px-4 py-2 text-center">
                        <button onClick={() => handleEditClick(enquiry)} className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
