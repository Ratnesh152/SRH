import { useState } from 'react';
import { API_URL } from '../../../config';

export default function FacultyProfileManagement({ facultyList2, fetchFacultyProfiles }) {
  const [facultyForm, setFacultyForm] = useState({ name: '', designation: '', qualification: '', category: 'key', isActive: true, order: 0 });
  const [editingFaculty, setEditingFaculty] = useState(null);

  const handleFacultySubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token_hr');
      const formData = new FormData();
      Object.keys(facultyForm).forEach(key => {
        if (facultyForm[key] !== null && facultyForm[key] !== '') formData.append(key, facultyForm[key]);
      });

      const url = editingFaculty ? `${API_URL}/faculty-profile/${editingFaculty}` : `${API_URL}/faculty-profile`;
      const method = editingFaculty ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { Authorization: `Bearer ${token}` }, body: formData });

      if (res.ok) {
        alert(editingFaculty ? 'Faculty updated successfully' : 'Faculty created successfully');
        setFacultyForm({ name: '', designation: '', qualification: '', category: 'key', isActive: true, order: 0 });
        setEditingFaculty(null);
        fetchFacultyProfiles();
      }
    } catch (error) {
      alert('Error saving faculty');
    }
  };

  const handleFacultyEdit = (faculty) => {
    setFacultyForm({ name: faculty.name, designation: faculty.designation, qualification: faculty.qualification, category: faculty.category, isActive: faculty.isActive, order: faculty.order, image: null });
    setEditingFaculty(faculty._id);
  };

  const handleFacultyDelete = async (id) => {
    if (!confirm('Delete this faculty?')) return;
    try {
      const token = localStorage.getItem('token_hr');
      const res = await fetch(`${API_URL}/faculty-profile/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) {
        alert('Faculty deleted successfully');
        fetchFacultyProfiles();
      }
    } catch (error) {
      alert('Error deleting faculty');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h3 className="text-xl font-semibold mb-4">Faculty Profiles Management</h3>
      <form onSubmit={handleFacultySubmit} className="mb-6 p-4 bg-gray-50 rounded">
        <h4 className="text-lg font-semibold mb-4">{editingFaculty ? 'Edit Faculty' : 'Add Faculty'}</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Name" value={facultyForm.name} onChange={(e) => setFacultyForm({ ...facultyForm, name: e.target.value })} className="px-4 py-2 border rounded" required />
          <input type="text" placeholder="Designation" value={facultyForm.designation} onChange={(e) => setFacultyForm({ ...facultyForm, designation: e.target.value })} className="px-4 py-2 border rounded" required />
          <input type="text" placeholder="Qualification" value={facultyForm.qualification} onChange={(e) => setFacultyForm({ ...facultyForm, qualification: e.target.value })} className="px-4 py-2 border rounded" />
          <select value={facultyForm.category} onChange={(e) => setFacultyForm({ ...facultyForm, category: e.target.value })} className="px-4 py-2 border rounded" required>
            <option value="key">Key Faculty</option>
            <option value="external">External Faculty</option>
            <option value="non-teaching">Non-Teaching Staff</option>
          </select>
          <div className="border-2 border-dashed border-gray-300 rounded-lg hover:border-primary transition-colors">
            <label className="cursor-pointer flex items-center gap-3 px-4 py-3">
              <input type="file" accept="image/*" onChange={(e) => setFacultyForm({ ...facultyForm, image: e.target.files[0] })} className="hidden" />
              <i className="fas fa-image text-blue-500 text-xl"></i>
              <span className="text-gray-700">{facultyForm.image ? facultyForm.image.name : 'Choose Image'}</span>
            </label>
          </div>
          <div className="flex gap-4 items-center">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={facultyForm.isActive} onChange={(e) => setFacultyForm({ ...facultyForm, isActive: e.target.checked })} className="w-4 h-4" />
              <span>Active</span>
            </label>
            <input type="number" placeholder="Order" value={facultyForm.order} onChange={(e) => setFacultyForm({ ...facultyForm, order: parseInt(e.target.value) })} className="px-4 py-2 border rounded w-24" />
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <button type="submit" className="btn btn-primary">{editingFaculty ? 'Update' : 'Add'} Faculty</button>
          {editingFaculty && <button type="button" onClick={() => { setEditingFaculty(null); setFacultyForm({ name: '', designation: '', qualification: '', category: 'key', isActive: true, order: 0 }); }} className="px-4 py-2 bg-gray-500 text-white rounded">Cancel</button>}
        </div>
      </form>

      <div className="space-y-2">
        <h4 className="font-semibold mb-3">Faculty List</h4>
        {facultyList2.map((faculty) => (
          <div key={faculty._id} className="flex justify-between items-center border p-3 rounded">
            <div className="flex-1">
              <p className="font-semibold">{faculty.name}</p>
              <p className="text-sm text-gray-600">{faculty.designation} | {faculty.qualification}</p>
              <p className="text-xs text-gray-500">{faculty.category} | Order: {faculty.order} | {faculty.isActive ? '✅ Active' : '❌ Inactive'}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleFacultyEdit(faculty)} className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">Edit</button>
              <button onClick={() => handleFacultyDelete(faculty._id)} className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
