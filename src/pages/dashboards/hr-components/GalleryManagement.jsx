import { useState } from 'react';
import { API_URL } from '../../../config';

export default function GalleryManagement({ galleryList, fetchGalleries }) {
  const [galleryForm, setGalleryForm] = useState({ category: '', year: '', images: [], isActive: true });
  const [editingGallery, setEditingGallery] = useState(null);
  const [customCategory, setCustomCategory] = useState('');
  const [customYear, setCustomYear] = useState('');

  const handleGallerySubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token_hr');
      const formData = new FormData();
      const finalCategory = galleryForm.category === 'custom' ? customCategory : galleryForm.category;
      const finalYear = galleryForm.year === 'custom' ? customYear : galleryForm.year;
      formData.append('category', finalCategory);
      formData.append('year', finalYear);
      formData.append('isActive', galleryForm.isActive);
      Array.from(galleryForm.images).forEach(file => formData.append('images', file));

      const url = editingGallery ? `${API_URL}/gallery/${editingGallery}` : `${API_URL}/gallery`;
      const method = editingGallery ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { Authorization: `Bearer ${token}` }, body: formData });

      if (res.ok) {
        alert(editingGallery ? 'Gallery updated successfully' : 'Gallery created successfully');
        setGalleryForm({ category: '', year: '', images: [], isActive: true });
        setCustomCategory('');
        setCustomYear('');
        setEditingGallery(null);
        fetchGalleries();
      }
    } catch (error) {
      alert('Error saving gallery');
    }
  };

  const handleGalleryEdit = (gallery) => {
    setGalleryForm({ category: gallery.category, year: gallery.year, images: [], isActive: gallery.isActive });
    setEditingGallery(gallery._id);
  };

  const handleGalleryDelete = async (id) => {
    if (!confirm('Delete this gallery?')) return;
    try {
      const token = localStorage.getItem('token_hr');
      const res = await fetch(`${API_URL}/gallery/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) {
        alert('Gallery deleted successfully');
        fetchGalleries();
      }
    } catch (error) {
      alert('Error deleting gallery');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h3 className="text-xl font-semibold mb-4">Gallery Management</h3>
      <form onSubmit={handleGallerySubmit} className="mb-6 p-4 bg-gray-50 rounded">
        <h4 className="text-lg font-semibold mb-4">{editingGallery ? 'Edit Gallery' : 'Add Gallery'}</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <select value={galleryForm.category} onChange={(e) => { setGalleryForm({ ...galleryForm, category: e.target.value }); setCustomCategory(''); }} className="px-4 py-2 border rounded w-full" required={!customCategory}>
              <option value="">Select Category</option>
              <option value="CLINICAL EXPERIENCE OF STUDENTS">CLINICAL EXPERIENCE OF STUDENTS</option>
              <option value="COMMUNITY EXPERIENCE OF STUDENTS">COMMUNITY EXPERIENCE OF STUDENTS</option>
              <option value="AWARENESS PROGRAMMES">AWARENESS PROGRAMMES</option>
              <option value="EDUCATIONAL VISITS">EDUCATIONAL VISITS</option>
              <option value="LAMPLIGHING OATH CEREMONY">LAMPLIGHING OATH CEREMONY</option>
              <option value="ANNUAL SPORTS WEEK">ANNUAL SPORTS WEEK</option>
              <option value="CULTURAL ACTIVITY">CULTURAL ACTIVITY</option>
              <option value="PLANTATION DAY">PLANTATION DAY</option>
              <option value="REPUBLIC & INDEPENDENCE DAY">REPUBLIC & INDEPENDENCE DAY</option>
              <option value="custom">+ Add New Category</option>
            </select>
            {galleryForm.category === 'custom' && <input type="text" placeholder="Enter new category" value={customCategory} onChange={(e) => setCustomCategory(e.target.value)} className="px-4 py-2 border rounded w-full mt-2" required />}
          </div>
          <div>
            <select value={galleryForm.year} onChange={(e) => { setGalleryForm({ ...galleryForm, year: e.target.value }); setCustomYear(''); }} className="px-4 py-2 border rounded w-full" required={!customYear}>
              <option value="">Select Year</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="2021">2021</option>
              <option value="2020">2020</option>
              <option value="2019">2019</option>
              <option value="custom">+ Add New Year</option>
            </select>
            {galleryForm.year === 'custom' && <input type="text" placeholder="Enter new year" value={customYear} onChange={(e) => setCustomYear(e.target.value)} className="px-4 py-2 border rounded w-full mt-2" required />}
          </div>
          <input type="file" multiple accept="image/*" onChange={(e) => setGalleryForm({ ...galleryForm, images: e.target.files })} className="px-4 py-2 border rounded" required={!editingGallery} />
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={galleryForm.isActive} onChange={(e) => setGalleryForm({ ...galleryForm, isActive: e.target.checked })} className="w-4 h-4" />
            <span>Active</span>
          </label>
        </div>
        <div className="flex gap-2 mt-4">
          <button type="submit" className="btn btn-primary">{editingGallery ? 'Update' : 'Add'} Gallery</button>
          {editingGallery && <button type="button" onClick={() => { setEditingGallery(null); setGalleryForm({ category: '', year: '', images: [], isActive: true }); }} className="px-4 py-2 bg-gray-500 text-white rounded">Cancel</button>}
        </div>
      </form>

      <div className="space-y-2">
        <h4 className="font-semibold mb-3">Gallery List</h4>
        {galleryList.map((gallery) => (
          <div key={gallery._id} className="flex justify-between items-center border p-3 rounded">
            <div className="flex-1">
              <p className="font-semibold">{gallery.category} - {gallery.year}</p>
              <p className="text-xs text-gray-500">{gallery.images.length} images | {gallery.isActive ? '✅ Active' : '❌ Inactive'}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleGalleryEdit(gallery)} className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">Edit</button>
              <button onClick={() => handleGalleryDelete(gallery._id)} className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
