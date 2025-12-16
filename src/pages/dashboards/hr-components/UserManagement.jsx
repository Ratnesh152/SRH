import { useState } from 'react';
import { API_URL } from '../../../config';

export default function UserManagement({ userList, fetchUserList }) {
  const [showForm, setShowForm] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [editUserId, setEditUserId] = useState(null);
  const [formData, setFormData] = useState({
    username: '', email: '', password: '', role: 'student',
    name: '', dob: '', gender: '', phone: '', fatherName: '', motherName: '',
    parentPhone: '', address: '', enrollmentNo: '', semester: '', year: '', courseName: '', empId: '', photo: null
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token_hr');
      const formDataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key]) formDataToSend.append(key, formData[key]);
      });

      const endpoint = editMode ? (formData.role === 'student' ? 'student' : 'faculty') : '';
      const url = editMode ? `${API_URL}/users/${editUserId}/${endpoint}` : `${API_URL}/users/create`;
      const method = editMode ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { Authorization: `Bearer ${token}` },
        body: formDataToSend
      });
      const data = await res.json();
      if (res.ok) {
        alert(editMode ? `${formData.role} updated successfully` : `${formData.role} created successfully`);
        setFormData({
          username: '', email: '', password: '', role: 'student',
          name: '', dob: '', gender: '', phone: '', fatherName: '', motherName: '',
          parentPhone: '', address: '', enrollmentNo: '', semester: '', year: '', courseName: '', empId: '', photo: null
        });
        setShowForm(false);
        setEditMode(false);
        setEditUserId(null);
        fetchUserList();
      } else {
        alert(data.message || 'Error: ' + JSON.stringify(data));
      }
    } catch (error) {
      alert(editMode ? 'Error updating' : 'Error creating user: ' + error.message);
    }
  };

  const handleEdit = async (userId, role) => {
    try {
      const token = localStorage.getItem('token_hr');
      const endpoint = role === 'student' ? 'student' : 'faculty';
      const res = await fetch(`${API_URL}/users/${userId}/${endpoint}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        if (role === 'student') {
          setFormData({
            username: '', email: '', password: '', role: 'student',
            name: data.name, dob: data.dob, gender: data.gender, phone: data.phone,
            fatherName: data.fatherName, motherName: data.motherName, parentPhone: data.parentPhone,
            address: data.address, enrollmentNo: data.enrollmentNo, semester: data.semester,
            year: data.year, courseName: data.courseName, empId: '', photo: null
          });
        } else {
          setFormData({
            username: '', email: '', password: '', role: 'faculty',
            name: data.name, phone: data.phone, empId: data.empId,
            dob: '', gender: '', fatherName: '', motherName: '', parentPhone: '',
            address: '', enrollmentNo: '', semester: '', year: '', courseName: '', photo: null
          });
        }
        setEditMode(true);
        setEditUserId(userId);
        setShowForm(true);
      }
    } catch (error) {
      alert('Error fetching details');
    }
  };

  const handleDelete = async (userId) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      const token = localStorage.getItem('token_hr');
      const res = await fetch(`${API_URL}/users/${userId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        alert('User deleted successfully');
        fetchUserList();
      } else {
        alert('Failed to delete user');
      }
    } catch (error) {
      alert('Error deleting user');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Student & Faculty Management</h3>
        <button onClick={() => { setShowForm(!showForm); setEditMode(false); setEditUserId(null); setFormData({ username: '', email: '', password: '', role: 'student', name: '', dob: '', gender: '', phone: '', fatherName: '', motherName: '', parentPhone: '', address: '', enrollmentNo: '', semester: '', year: '', courseName: '', empId: '', photo: null }); }} className="btn btn-primary">
          {showForm ? 'Cancel' : 'Create User'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded">
          <h4 className="text-lg font-semibold mb-4">{editMode ? `Edit ${formData.role}` : 'Create User'}</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {!editMode && (
              <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="px-4 py-2 border rounded">
                <option value="student">Student</option>
                <option value="faculty">Faculty</option>
              </select>
            )}
            {!editMode && (
              <>
                <input type="text" placeholder="Username" value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} className="px-4 py-2 border rounded" required />
                <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="px-4 py-2 border rounded" required />
                <input type="password" placeholder="Password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="px-4 py-2 border rounded" required />
              </>
            )}

            {(formData.role === 'student' && !editMode) && (
              <>
                <input type="file" accept="image/*" onChange={(e) => setFormData({ ...formData, photo: e.target.files[0] })} className="px-4 py-2 border rounded" />
                <input type="text" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="px-4 py-2 border rounded" required />
                <input type="date" placeholder="Date of Birth" value={formData.dob} onChange={(e) => setFormData({ ...formData, dob: e.target.value })} className="px-4 py-2 border rounded" required />
                <select value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })} className="px-4 py-2 border rounded" required>
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                <input type="tel" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="px-4 py-2 border rounded" required />
                <input type="text" placeholder="Father's Name" value={formData.fatherName} onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })} className="px-4 py-2 border rounded" required />
                <input type="text" placeholder="Mother's Name" value={formData.motherName} onChange={(e) => setFormData({ ...formData, motherName: e.target.value })} className="px-4 py-2 border rounded" required />
                <input type="tel" placeholder="Parent Phone" value={formData.parentPhone} onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })} className="px-4 py-2 border rounded" required />
                <input type="text" placeholder="Enrollment No" value={formData.enrollmentNo} onChange={(e) => setFormData({ ...formData, enrollmentNo: e.target.value })} className="px-4 py-2 border rounded" required />
                <select value={formData.courseName} onChange={(e) => setFormData({ ...formData, courseName: e.target.value })} className="px-4 py-2 border rounded" required>
                  <option value="">Select Course</option>
                  <option value="B.SC. NURSING">B.SC. NURSING</option>
                  <option value="G.N.M.">G.N.M.</option>
                  <option value="A.N.M.">A.N.M.</option>
                  <option value="D.OPTO.">D.OPTO.</option>
                  <option value="M.SC. NURSING">M.SC. NURSING</option>
                  <option value="POST B.SC. NURSING">POST B.SC. NURSING</option>
                </select>
                <select value={formData.year} onChange={(e) => setFormData({ ...formData, year: e.target.value })} className="px-4 py-2 border rounded" required>
                  <option value="">Select Year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
                {formData.courseName === 'B.SC. NURSING' ? (
                  <select value={formData.semester} onChange={(e) => setFormData({ ...formData, semester: e.target.value })} className="px-4 py-2 border rounded" required>
                    <option value="">Select Semester</option>
                    <option value="1st">1st Semester</option>
                    <option value="2nd">2nd Semester</option>
                    <option value="3rd">3rd Semester</option>
                    <option value="4th">4th Semester</option>
                    <option value="5th">5th Semester</option>
                    <option value="6th">6th Semester</option>
                    <option value="7th">7th Semester</option>
                    <option value="8th">8th Semester</option>
                  </select>
                ) : (
                  <input type="hidden" value="" />
                )}
                <textarea placeholder="Address" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} className="px-4 py-2 border rounded md:col-span-2" rows="2" required></textarea>
              </>
            )}
            {(formData.role === 'faculty' && !editMode) && (
              <>
                <input type="file" accept="image/*" onChange={(e) => setFormData({ ...formData, photo: e.target.files[0] })} className="px-4 py-2 border rounded" />
                <input type="text" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="px-4 py-2 border rounded" required />
                <input type="tel" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="px-4 py-2 border rounded" required />
                <input type="text" placeholder="Employee ID" value={formData.empId} onChange={(e) => setFormData({ ...formData, empId: e.target.value })} className="px-4 py-2 border rounded" required />
              </>
            )}
            {editMode && (
              <>
                <input type="file" accept="image/*" onChange={(e) => setFormData({ ...formData, photo: e.target.files[0] })} className="px-4 py-2 border rounded" />
                <input type="text" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="px-4 py-2 border rounded" required />
                <input type="tel" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="px-4 py-2 border rounded" required />
                {formData.role === 'student' ? (
                  <>
                    <select value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })} className="px-4 py-2 border rounded" required>
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                    <input type="text" placeholder="Father's Name" value={formData.fatherName} onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })} className="px-4 py-2 border rounded" required />
                    <input type="text" placeholder="Mother's Name" value={formData.motherName} onChange={(e) => setFormData({ ...formData, motherName: e.target.value })} className="px-4 py-2 border rounded" required />
                    <input type="tel" placeholder="Parent Phone" value={formData.parentPhone} onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })} className="px-4 py-2 border rounded" required />
                    <input type="text" placeholder="Enrollment No" value={formData.enrollmentNo} onChange={(e) => setFormData({ ...formData, enrollmentNo: e.target.value })} className="px-4 py-2 border rounded" required />
                    {formData.courseName === 'B.SC. NURSING' && (
                      <select value={formData.semester} onChange={(e) => setFormData({ ...formData, semester: e.target.value })} className="px-4 py-2 border rounded" required>
                        <option value="">Select Semester</option>
                        <option value="1st">1st Semester</option>
                        <option value="2nd">2nd Semester</option>
                        <option value="3rd">3rd Semester</option>
                        <option value="4th">4th Semester</option>
                        <option value="5th">5th Semester</option>
                        <option value="6th">6th Semester</option>
                        <option value="7th">7th Semester</option>
                        <option value="8th">8th Semester</option>
                      </select>
                    )}
                    <select value={formData.year} onChange={(e) => setFormData({ ...formData, year: e.target.value })} className="px-4 py-2 border rounded" required>
                      <option value="">Select Year</option>
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                    </select>
                    <select value={formData.courseName} onChange={(e) => setFormData({ ...formData, courseName: e.target.value })} className="px-4 py-2 border rounded" required>
                      <option value="">Select Course</option>
                      <option value="B.SC. NURSING">B.SC. NURSING</option>
                      <option value="G.N.M.">G.N.M.</option>
                      <option value="A.N.M.">A.N.M.</option>
                      <option value="D.OPTO.">D.OPTO.</option>
                      <option value="M.SC. NURSING">M.SC. NURSING</option>
                      <option value="POST B.SC. NURSING">POST B.SC. NURSING</option>
                    </select>
                    <textarea placeholder="Address" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} className="px-4 py-2 border rounded md:col-span-2" rows="2" required></textarea>
                  </>
                ) : (
                  <input type="text" placeholder="Employee ID" value={formData.empId} onChange={(e) => setFormData({ ...formData, empId: e.target.value })} className="px-4 py-2 border rounded" required />
                )}
              </>
            )}
          </div>
          <button type="submit" className="btn btn-primary">{editMode ? `Update ${formData.role}` : 'Create User'}</button>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">Username</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Role</th>
              <th className="px-4 py-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {userList.map((u) => (
              <tr key={u._id} className="border-t">
                <td className="px-4 py-2">{u.username}</td>
                <td className="px-4 py-2">{u.email}</td>
                <td className="px-4 py-2 capitalize">{u.role}</td>
                <td className="px-4 py-2 text-center">
                  <button onClick={() => handleEdit(u._id, u.role)} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 mr-2">Edit</button>
                  <button onClick={() => handleDelete(u._id)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
