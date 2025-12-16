import { useState } from 'react';
import { API_URL } from '../../../config';

export default function MarqueeManagement({ marquees, fetchMarquees }) {
  const [marqueeForm, setMarqueeForm] = useState({ text: '', link: '', file: null, isActive: true, order: 0 });
  const [editingMarquee, setEditingMarquee] = useState(null);

  const handleMarqueeSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token_hr');
      const url = editingMarquee ? `${API_URL}/marquee/${editingMarquee}` : `${API_URL}/marquee`;
      const method = editingMarquee ? 'PUT' : 'POST';
      const formData = new FormData();
      formData.append('text', marqueeForm.text);
      formData.append('link', marqueeForm.link);
      formData.append('isActive', marqueeForm.isActive);
      formData.append('order', marqueeForm.order);
      if (marqueeForm.file) formData.append('file', marqueeForm.file);

      const res = await fetch(url, { method, headers: { Authorization: `Bearer ${token}` }, body: formData });
      if (res.ok) {
        alert(editingMarquee ? 'Marquee updated successfully' : 'Marquee created successfully');
        setMarqueeForm({ text: '', link: '', file: null, isActive: true, order: 0 });
        setEditingMarquee(null);
        fetchMarquees();
      }
    } catch (error) {
      alert('Error saving marquee');
    }
  };

  const handleMarqueeEdit = (marquee) => {
    setMarqueeForm({ text: marquee.text, link: marquee.link, file: null, isActive: marquee.isActive, order: marquee.order });
    setEditingMarquee(marquee._id);
  };

  const handleMarqueeDelete = async (id) => {
    if (!confirm('Delete this marquee?')) return;
    try {
      const token = localStorage.getItem('token_hr');
      const res = await fetch(`${API_URL}/marquee/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) {
        alert('Marquee deleted successfully');
        fetchMarquees();
      }
    } catch (error) {
      alert('Error deleting marquee');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h3 className="text-xl font-semibold mb-4">Marquee Management</h3>
      <form onSubmit={handleMarqueeSubmit} className="mb-6 p-4 bg-gray-50 rounded">
        <h4 className="text-lg font-semibold mb-4">{editingMarquee ? 'Edit Marquee' : 'Add Marquee'}</h4>
        <div className="grid grid-cols-1 gap-4">
          <input type="text" placeholder="Marquee Text" value={marqueeForm.text} onChange={(e) => setMarqueeForm({ ...marqueeForm, text: e.target.value })} className="px-4 py-2 border rounded" required />
          <input type="text" placeholder="Link (optional)" value={marqueeForm.link} onChange={(e) => setMarqueeForm({ ...marqueeForm, link: e.target.value })} className="px-4 py-2 border rounded" />
          <input type="file" onChange={(e) => setMarqueeForm({ ...marqueeForm, file: e.target.files[0] })} className="px-4 py-2 border rounded" />
          <div className="flex gap-4 items-center">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={marqueeForm.isActive} onChange={(e) => setMarqueeForm({ ...marqueeForm, isActive: e.target.checked })} className="w-4 h-4" />
              <span>Active</span>
            </label>
            <input type="number" placeholder="Order" value={marqueeForm.order} onChange={(e) => setMarqueeForm({ ...marqueeForm, order: parseInt(e.target.value) })} className="px-4 py-2 border rounded w-24" />
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <button type="submit" className="btn btn-primary">{editingMarquee ? 'Update' : 'Add'} Marquee</button>
          {editingMarquee && <button type="button" onClick={() => { setEditingMarquee(null); setMarqueeForm({ text: '', link: '', file: null, isActive: true, order: 0 }); }} className="px-4 py-2 bg-gray-500 text-white rounded">Cancel</button>}
        </div>
      </form>

      <div className="space-y-2">
        <h4 className="font-semibold mb-3">Marquee List</h4>
        {marquees.map((marquee) => (
          <div key={marquee._id} className="flex justify-between items-center border p-3 rounded">
            <div className="flex-1">
              <p className="font-semibold">{marquee.text}</p>
              {marquee.link && <p className="text-sm text-blue-600">{marquee.link}</p>}
              <p className="text-xs text-gray-500">Order: {marquee.order} | Status: {marquee.isActive ? '✅ Active' : '❌ Inactive'}</p>
            </div>
            <div className="flex gap-2">
              {marquee.link && marquee.link.startsWith('/uploads') && <a href={`${API_URL.replace('/api', '')}${marquee.link}`} target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600">Open</a>}
              <button onClick={() => handleMarqueeEdit(marquee)} className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">Edit</button>
              <button onClick={() => handleMarqueeDelete(marquee._id)} className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
