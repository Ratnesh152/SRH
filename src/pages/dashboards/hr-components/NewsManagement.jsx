import { useState } from 'react';
import { API_URL } from '../../../config';

export default function NewsManagement({ newsList, fetchNews }) {
  const [newsForm, setNewsForm] = useState({ title: '', category: '', date: new Date().toISOString().split('T')[0], isPrevious: false, isActive: true });
  const [editingNews, setEditingNews] = useState(null);

  const handleNewsSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token_hr');
      const formData = new FormData();
      Object.keys(newsForm).forEach(key => {
        if (newsForm[key] !== null && newsForm[key] !== '') formData.append(key, newsForm[key]);
      });

      const url = editingNews ? `${API_URL}/news/${editingNews}` : `${API_URL}/news`;
      const method = editingNews ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { Authorization: `Bearer ${token}` }, body: formData });

      if (res.ok) {
        alert(editingNews ? 'News updated successfully' : 'News created successfully');
        setNewsForm({ title: '', category: '', date: new Date().toISOString().split('T')[0], isPrevious: false, isActive: true });
        setEditingNews(null);
        fetchNews();
      }
    } catch (error) {
      alert('Error saving news');
    }
  };

  const handleNewsEdit = (news) => {
    setNewsForm({ title: news.title, category: news.category, date: news.date.split('T')[0], isPrevious: news.isPrevious, isActive: news.isActive, pdfFile: null, image: null });
    setEditingNews(news._id);
  };

  const handleNewsDelete = async (id) => {
    if (!confirm('Delete this news?')) return;
    try {
      const token = localStorage.getItem('token_hr');
      const res = await fetch(`${API_URL}/news/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) {
        alert('News deleted successfully');
        fetchNews();
      }
    } catch (error) {
      alert('Error deleting news');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h3 className="text-xl font-semibold mb-4">News & Events Management</h3>
      <form onSubmit={handleNewsSubmit} className="mb-6 p-4 bg-gray-50 rounded">
        <h4 className="text-lg font-semibold mb-4">{editingNews ? 'Edit News' : 'Add News'}</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Title" value={newsForm.title} onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })} className="px-4 py-2 border rounded" required />
          <select value={newsForm.category} onChange={(e) => setNewsForm({ ...newsForm, category: e.target.value })} className="px-4 py-2 border rounded" required>
            <option value="">Select Category</option>
            <option value="Holiday">Holiday</option>
            <option value="Important">Important</option>
            <option value="Fee Notice">Fee Notice</option>
            <option value="Event">Event</option>
            <option value="Academic">Academic</option>
            <option value="Admission">Admission</option>
            <option value="Social">Social</option>
            <option value="Exam Fees">Exam Fees</option>
          </select>
          <input type="date" value={newsForm.date} onChange={(e) => setNewsForm({ ...newsForm, date: e.target.value })} className="px-4 py-2 border rounded" required />
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={newsForm.isPrevious} onChange={(e) => setNewsForm({ ...newsForm, isPrevious: e.target.checked })} className="w-4 h-4" />
              <span>Previous Event</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={newsForm.isActive} onChange={(e) => setNewsForm({ ...newsForm, isActive: e.target.checked })} className="w-4 h-4" />
              <span>Active</span>
            </label>
          </div>
          <div className="border-2 border-dashed border-gray-300 rounded-lg hover:border-primary transition-colors">
            <label className="cursor-pointer flex items-center gap-3 px-4 py-3">
              <input type="file" accept=".pdf" onChange={(e) => setNewsForm({ ...newsForm, pdfFile: e.target.files[0] })} className="hidden" />
              <i className="fas fa-file text-red-500 text-xl"></i>
              <span className="text-gray-700">{newsForm.pdfFile ? newsForm.pdfFile.name : 'Choose PDF'}</span>
            </label>
          </div>
          <div className="border-2 border-dashed border-gray-300 rounded-lg hover:border-primary transition-colors">
            <label className="cursor-pointer flex items-center gap-3 px-4 py-3">
              <input type="file" accept="image/*" onChange={(e) => setNewsForm({ ...newsForm, image: e.target.files[0] })} className="hidden" />
              <i className="fas fa-image text-blue-500 text-xl"></i>
              <span className="text-gray-700">{newsForm.image ? newsForm.image.name : 'Choose Image'}</span>
            </label>
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <button type="submit" className="btn btn-primary">{editingNews ? 'Update' : 'Add'} News</button>
          {editingNews && <button type="button" onClick={() => { setEditingNews(null); setNewsForm({ title: '', category: '', date: new Date().toISOString().split('T')[0], isPrevious: false, isActive: true }); }} className="px-4 py-2 bg-gray-500 text-white rounded">Cancel</button>}
        </div>
      </form>

      <div className="space-y-2">
        <h4 className="font-semibold mb-3">News List</h4>
        {newsList.map((news) => (
          <div key={news._id} className="flex justify-between items-center border p-3 rounded">
            <div className="flex-1">
              <p className="font-semibold">{news.title}</p>
              <p className="text-sm text-gray-600">{news.category} | {new Date(news.date).toLocaleDateString()}</p>
              <p className="text-xs text-gray-500">{news.isPrevious ? '📅 Previous Event' : '🆕 Current'} | {news.isActive ? '✅ Active' : '❌ Inactive'}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleNewsEdit(news)} className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">Edit</button>
              <button onClick={() => handleNewsDelete(news._id)} className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
