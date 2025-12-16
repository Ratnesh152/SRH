import { useState } from 'react';
import { API_URL } from '../../../config';

export default function PlacementManagement({ placementList, fetchPlacements }) {
  const [placementForm, setPlacementForm] = useState({ name: '', position: '', hospital: '', batch: '', isActive: true, order: 0 });
  const [editingPlacement, setEditingPlacement] = useState(null);

  const handlePlacementSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token_hr');
      const formData = new FormData();
      Object.keys(placementForm).forEach(key => {
        if (placementForm[key] !== null && placementForm[key] !== '') formData.append(key, placementForm[key]);
      });

      const url = editingPlacement ? `${API_URL}/placement/${editingPlacement}` : `${API_URL}/placement`;
      const method = editingPlacement ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { Authorization: `Bearer ${token}` }, body: formData });

      if (res.ok) {
        alert(editingPlacement ? 'Placement updated successfully' : 'Placement created successfully');
        setPlacementForm({ name: '', position: '', hospital: '', batch: '', isActive: true, order: 0 });
        setEditingPlacement(null);
        fetchPlacements();
      }
    } catch (error) {
      alert('Error saving placement');
    }
  };

  const handlePlacementEdit = (placement) => {
    setPlacementForm({ name: placement.name, position: placement.position, hospital: placement.hospital, batch: placement.batch, isActive: placement.isActive, order: placement.order, photo: null });
    setEditingPlacement(placement._id);
  };

  const handlePlacementDelete = async (id) => {
    if (!confirm('Delete this placement?')) return;
    try {
      const token = localStorage.getItem('token_hr');
      const res = await fetch(`${API_URL}/placement/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      if (res.ok) {
        alert('Placement deleted successfully');
        fetchPlacements();
      }
    } catch (error) {
      alert('Error deleting placement');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h3 className="text-xl font-semibold mb-4">Top Placements Management</h3>
      <form onSubmit={handlePlacementSubmit} className="mb-6 p-4 bg-gray-50 rounded">
        <h4 className="text-lg font-semibold mb-4">{editingPlacement ? 'Edit Placement' : 'Add Placement'}</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Student Name" value={placementForm.name} onChange={(e) => setPlacementForm({ ...placementForm, name: e.target.value })} className="px-4 py-2 border rounded" required />
          <input type="text" placeholder="Position" value={placementForm.position} onChange={(e) => setPlacementForm({ ...placementForm, position: e.target.value })} className="px-4 py-2 border rounded" required />
          <input type="text" placeholder="Hospital" value={placementForm.hospital} onChange={(e) => setPlacementForm({ ...placementForm, hospital: e.target.value })} className="px-4 py-2 border rounded" required />
          <input type="text" placeholder="Batch (e.g., G.N.M. 2019)" value={placementForm.batch} onChange={(e) => setPlacementForm({ ...placementForm, batch: e.target.value })} className="px-4 py-2 border rounded" required />
          <div className="border-2 border-dashed border-gray-300 rounded-lg hover:border-primary transition-colors">
            <label className="cursor-pointer flex items-center gap-3 px-4 py-3">
              <input type="file" accept="image/*" onChange={(e) => setPlacementForm({ ...placementForm, photo: e.target.files[0] })} className="hidden" />
              <i className="fas fa-image text-blue-500 text-xl"></i>
              <span className="text-gray-700">{placementForm.photo ? placementForm.photo.name : 'Choose Photo'}</span>
            </label>
          </div>
          <div className="flex gap-4 items-center">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={placementForm.isActive} onChange={(e) => setPlacementForm({ ...placementForm, isActive: e.target.checked })} className="w-4 h-4" />
              <span>Active</span>
            </label>
            <input type="number" placeholder="Order" value={placementForm.order} onChange={(e) => setPlacementForm({ ...placementForm, order: parseInt(e.target.value) })} className="px-4 py-2 border rounded w-24" />
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <button type="submit" className="btn btn-primary">{editingPlacement ? 'Update' : 'Add'} Placement</button>
          {editingPlacement && <button type="button" onClick={() => { setEditingPlacement(null); setPlacementForm({ name: '', position: '', hospital: '', batch: '', isActive: true, order: 0 }); }} className="px-4 py-2 bg-gray-500 text-white rounded">Cancel</button>}
        </div>
      </form>

      <div className="space-y-2">
        <h4 className="font-semibold mb-3">Placement List</h4>
        {placementList.map((placement) => (
          <div key={placement._id} className="flex justify-between items-center border p-3 rounded">
            <div className="flex-1">
              <p className="font-semibold">{placement.name}</p>
              <p className="text-sm text-gray-600">{placement.position} | {placement.hospital}</p>
              <p className="text-xs text-gray-500">{placement.batch} | Order: {placement.order} | {placement.isActive ? '✅ Active' : '❌ Inactive'}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handlePlacementEdit(placement)} className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600">Edit</button>
              <button onClick={() => handlePlacementDelete(placement._id)} className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
