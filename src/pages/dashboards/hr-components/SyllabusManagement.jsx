import { useState } from 'react';
import { API_URL } from '../../../config';

export default function SyllabusManagement({ syllabusList, fetchSyllabus }) {
  const [syllabusForm, setSyllabusForm] = useState({ course: '', year: '', file: null });

  const handleSyllabusUpload = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token_hr');
      const formData = new FormData();
      formData.append('course', syllabusForm.course);
      formData.append('year', syllabusForm.year);
      if (syllabusForm.file) formData.append('file', syllabusForm.file);

      const res = await fetch(`${API_URL}/syllabus`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData
      });

      if (res.ok) {
        alert('Syllabus uploaded successfully');
        setSyllabusForm({ course: '', year: '', file: null });
        fetchSyllabus();
      } else {
        const error = await res.json();
        alert('Failed to upload syllabus: ' + (error.message || 'Unknown error'));
      }
    } catch (error) {
      alert('Error uploading syllabus: ' + error.message);
    }
  };

  const handleSyllabusDelete = async (id) => {
    if (!confirm('Delete this syllabus?')) return;
    try {
      const token = localStorage.getItem('token_hr');
      const res = await fetch(`${API_URL}/syllabus/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        alert('Syllabus deleted successfully');
        fetchSyllabus();
      }
    } catch (error) {
      alert('Error deleting syllabus');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h3 className="text-xl font-semibold mb-4">Syllabus Management</h3>

      <form onSubmit={handleSyllabusUpload} className="mb-6 p-4 bg-gray-50 rounded">
        <h4 className="text-lg font-semibold mb-4">Upload Syllabus</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select value={syllabusForm.course} onChange={(e) => setSyllabusForm({ ...syllabusForm, course: e.target.value })} className="px-4 py-2 border rounded" required>
            <option value="">Select Course</option>
            <option value="B.SC. NURSING">B.SC. NURSING</option>
            <option value="G.N.M.">G.N.M.</option>
            <option value="A.N.M.">A.N.M.</option>
            <option value="D.OPTO.">D.OPTO.</option>
            <option value="M.SC. NURSING">M.SC. NURSING</option>
            <option value="POST B.SC. NURSING">POST B.SC. NURSING</option>
          </select>
          <select value={syllabusForm.year} onChange={(e) => setSyllabusForm({ ...syllabusForm, year: e.target.value })} className="px-4 py-2 border rounded" required>
            <option value="">Select Year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>
          <input type="file" onChange={(e) => setSyllabusForm({ ...syllabusForm, file: e.target.files[0] })} className="px-4 py-2 border rounded" required />
        </div>
        <button type="submit" className="mt-4 btn btn-primary">Upload Syllabus</button>
      </form>

      <div className="space-y-2">
        <h4 className="font-semibold mb-3">Uploaded Syllabus</h4>
        {syllabusList.map((syllabus) => (
          <div key={syllabus._id} className="flex justify-between items-center border p-3 rounded">
            <div>
              <p className="font-semibold">{syllabus.course} - {syllabus.year}</p>
              <p className="text-sm text-gray-600">{new Date(syllabus.createdAt).toLocaleDateString()}</p>
            </div>
            <button onClick={() => handleSyllabusDelete(syllabus._id)} className="text-red-600 hover:underline">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
