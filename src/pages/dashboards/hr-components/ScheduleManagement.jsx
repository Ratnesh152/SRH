import { useState } from 'react';
import { API_URL } from '../../../config';

export default function ScheduleManagement({ schedules, facultyList, fetchSchedules }) {
  const [scheduleForm, setScheduleForm] = useState({ title: '', targetRole: 'student', year: '', file: null });

  const handleScheduleUpload = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token_hr');
      const formData = new FormData();
      formData.append('title', scheduleForm.title);
      formData.append('targetRole', scheduleForm.targetRole);
      if (scheduleForm.year) formData.append('year', scheduleForm.year);
      if (scheduleForm.file) formData.append('file', scheduleForm.file);

      const res = await fetch(`${API_URL}/schedules`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData
      });

      if (res.ok) {
        alert('Schedule uploaded successfully');
        setScheduleForm({ title: '', targetRole: 'student', year: '', file: null });
        fetchSchedules();
      } else {
        const error = await res.json();
        alert('Failed to upload schedule: ' + (error.message || 'Unknown error'));
      }
    } catch (error) {
      alert('Error uploading schedule: ' + error.message);
    }
  };

  const handleScheduleDelete = async (id) => {
    if (!confirm('Delete this schedule?')) return;
    try {
      const token = localStorage.getItem('token_hr');
      const res = await fetch(`${API_URL}/schedules/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        alert('Schedule deleted successfully');
        fetchSchedules();
      }
    } catch (error) {
      alert('Error deleting schedule');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h3 className="text-xl font-semibold mb-4">Schedule Management</h3>

      <form onSubmit={handleScheduleUpload} className="mb-6 p-4 bg-gray-50 rounded">
        <h4 className="text-lg font-semibold mb-4">Upload Schedule</h4>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <select value={scheduleForm.targetRole} onChange={(e) => setScheduleForm({ ...scheduleForm, targetRole: e.target.value, title: '', year: '' })} className="px-4 py-2 border rounded">
            <option value="student">For Students</option>
            <option value="faculty">For Faculty</option>
            <option value="both">For Both</option>
          </select>
          {scheduleForm.targetRole === 'faculty' ? (
            <select value={scheduleForm.title} onChange={(e) => setScheduleForm({ ...scheduleForm, title: e.target.value })} className="px-4 py-2 border rounded" required>
              <option value="">Select Faculty</option>
              {facultyList.map(f => <option key={f._id} value={f.username}>{f.username}</option>)}
            </select>
          ) : scheduleForm.targetRole === 'student' ? (
            <>
              <select value={scheduleForm.title} onChange={(e) => setScheduleForm({ ...scheduleForm, title: e.target.value, year: '' })} className="px-4 py-2 border rounded" required>
                <option value="">Select Course</option>
                <option value="B.SC. NURSING">B.SC. NURSING</option>
                <option value="G.N.M.">G.N.M.</option>
                <option value="A.N.M.">A.N.M.</option>
                <option value="D.OPTO.">D.OPTO.</option>
                <option value="M.SC. NURSING">M.SC. NURSING</option>
                <option value="POST B.SC. NURSING">POST B.SC. NURSING</option>
              </select>
              {scheduleForm.title && (
                <select value={scheduleForm.year} onChange={(e) => setScheduleForm({ ...scheduleForm, year: e.target.value })} className="px-4 py-2 border rounded" required>
                  <option value="">Select Year</option>
                  {scheduleForm.title === 'B.SC. NURSING' ? (
                    <>
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                    </>
                  ) : scheduleForm.title === 'G.N.M.' ? (
                    <>
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                    </>
                  ) : (
                    <>
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                    </>
                  )}
                </select>
              )}
            </>
          ) : (
            <input type="text" placeholder="Schedule Title" value={scheduleForm.title} onChange={(e) => setScheduleForm({ ...scheduleForm, title: e.target.value })} className="px-4 py-2 border rounded" required />
          )}
          <input type="file" onChange={(e) => setScheduleForm({ ...scheduleForm, file: e.target.files[0] })} className="px-4 py-2 border rounded" required />
        </div>
        <button type="submit" className="mt-4 btn btn-primary">Upload Schedule</button>
      </form>

      <div className="space-y-2">
        <h4 className="font-semibold mb-3">Uploaded Schedules</h4>
        {schedules.map((schedule) => (
          <div key={schedule._id} className="flex justify-between items-center border p-3 rounded">
            <div>
              <p className="font-semibold">{schedule.title}{schedule.year && ` - ${schedule.year}`}</p>
              <p className="text-sm text-gray-600">Target: {schedule.targetRole} - {new Date(schedule.createdAt).toLocaleDateString()}</p>
            </div>
            <div className="flex gap-2">
              <a href={`${API_URL.replace('/api', '')}${schedule.file}`} target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">Open</a>
              <button onClick={() => handleScheduleDelete(schedule._id)} className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
