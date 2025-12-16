import { useState } from 'react';
import { API_URL } from '../../../config';

export default function FeeManagement({ feeStructures, fetchFeeStructures }) {
  const [selectedCourse, setSelectedCourse] = useState('B.SC. NURSING');
  const [editingFee, setEditingFee] = useState(null);

  const handleInputChange = (key, field, value) => {
    setEditingFee(prev => ({ ...prev, [key]: { ...prev[key], [field]: value } }));
  };

  const calculateTotal = (fee) => {
    return (parseInt(fee.tuition || 0) + parseInt(fee.admission || 0) + parseInt(fee.exam || 0) + parseInt(fee.affiliation || 0) + parseInt(fee.misc || 0));
  };

  const handleFeeUpdate = async (feeData) => {
    try {
      const token = localStorage.getItem('token_hr');
      const res = await fetch(`${API_URL}/fees/structure`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(feeData)
      });
      if (res.ok) {
        alert('Fee structure updated successfully');
        setEditingFee(null);
        fetchFeeStructures();
      } else {
        const error = await res.json();
        alert('Failed to update fee structure: ' + error.message);
      }
    } catch (error) {
      alert('Error updating fee structure');
    }
  };

  const renderFeeTable = (years, hasSemester = false) => {
    return years.map((yearData, idx) => {
      const { year, semester } = yearData;
      const key = semester ? `${selectedCourse}-${year}-${semester}` : `${selectedCourse}-${year}`;
      const existing = feeStructures.find(f => f.courseName === selectedCourse && f.year === year && (!semester || f.semester === semester));
      const isEditing = editingFee && editingFee[key];
      const fee = isEditing || existing || { tuition: 40000, admission: idx === 0 ? 10000 : 0, exam: 3500, affiliation: 3500, misc: 0 };

      return (
        <tr key={key} className="border-t hover:bg-gray-50">
          <td className="px-4 py-3 text-gray-800">{semester || year}</td>
          {semester && <td className="px-4 py-3 text-gray-600">{year}</td>}
          <td className="px-4 py-3 text-right">
            {isEditing ? <input type="number" value={fee.tuition} onChange={(e) => handleInputChange(key, 'tuition', e.target.value)} className="w-24 px-2 py-1 border rounded text-right" /> : `₹${fee.tuition?.toLocaleString() || 0}`}
          </td>
          <td className="px-4 py-3 text-right">
            {isEditing ? <input type="number" value={fee.admission || 0} onChange={(e) => handleInputChange(key, 'admission', e.target.value)} className="w-24 px-2 py-1 border rounded text-right" /> : (fee.admission ? `₹${fee.admission.toLocaleString()}` : '-')}
          </td>
          <td className="px-4 py-3 text-right">
            {isEditing ? <input type="number" value={fee.exam || 0} onChange={(e) => handleInputChange(key, 'exam', e.target.value)} className="w-24 px-2 py-1 border rounded text-right" /> : `₹${fee.exam?.toLocaleString() || 0}`}
          </td>
          <td className="px-4 py-3 text-right">
            {isEditing ? <input type="number" value={fee.affiliation || 0} onChange={(e) => handleInputChange(key, 'affiliation', e.target.value)} className="w-24 px-2 py-1 border rounded text-right" /> : `₹${fee.affiliation?.toLocaleString() || 0}`}
          </td>
          <td className="px-4 py-3 text-right">
            {isEditing ? <input type="number" value={fee.misc || 0} onChange={(e) => handleInputChange(key, 'misc', e.target.value)} className="w-24 px-2 py-1 border rounded text-right" /> : `₹${fee.misc?.toLocaleString() || 0}`}
          </td>
          <td className="px-4 py-3 text-right font-semibold">₹{isEditing ? calculateTotal(fee).toLocaleString() : (fee.total?.toLocaleString() || 55000)}</td>
          <td className="px-4 py-3 text-center">
            {isEditing ? (
              <div className="flex gap-2 justify-center">
                <button onClick={() => handleFeeUpdate({ courseName: selectedCourse, year, semester, ...fee, total: calculateTotal(fee) })} className="bg-green-500 text-white px-3 py-1 rounded text-sm">Save</button>
                <button onClick={() => setEditingFee(null)} className="bg-gray-500 text-white px-3 py-1 rounded text-sm">Cancel</button>
              </div>
            ) : (
              <button onClick={() => setEditingFee({ [key]: fee })} className="bg-blue-500 text-white px-3 py-1 rounded text-sm">Edit</button>
            )}
          </td>
        </tr>
      );
    });
  };

  const bscSemesters = ['1st Semester', '2nd Semester', '3rd Semester', '4th Semester', '5th Semester', '6th Semester', '7th Semester', '8th Semester'].map((sem, idx) => ({
    semester: sem,
    year: idx < 2 ? '1st Year' : idx < 4 ? '2nd Year' : idx < 6 ? '3rd Year' : '4th Year'
  }));

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Fee Structure Management</h2>
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">Select Course</label>
        <select value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)} className="px-4 py-2 border rounded">
          <option value="B.SC. NURSING">B.SC. NURSING</option>
          <option value="G.N.M.">G.N.M.</option>
          <option value="A.N.M.">A.N.M.</option>
          <option value="D.OPTO.">D.OPTO.</option>
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left text-gray-700">{selectedCourse === 'B.SC. NURSING' ? 'Semester' : 'Year'}</th>
              {selectedCourse === 'B.SC. NURSING' && <th className="px-4 py-3 text-left text-gray-700">Year</th>}
              <th className="px-4 py-3 text-right text-gray-700">Tuition</th>
              <th className="px-4 py-3 text-right text-gray-700">Admission</th>
              <th className="px-4 py-3 text-right text-gray-700">Exam</th>
              <th className="px-4 py-3 text-right text-gray-700">Affiliation</th>
              <th className="px-4 py-3 text-right text-gray-700">Misc</th>
              <th className="px-4 py-3 text-right text-gray-700">Total</th>
              <th className="px-4 py-3 text-center text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {selectedCourse === 'B.SC. NURSING' && renderFeeTable(bscSemesters, true)}
            {selectedCourse === 'G.N.M.' && renderFeeTable([{ year: '1st Year' }, { year: '2nd Year' }, { year: '3rd Year' }])}
            {selectedCourse === 'A.N.M.' && renderFeeTable([{ year: '1st Year' }, { year: '2nd Year' }])}
            {selectedCourse === 'D.OPTO.' && renderFeeTable([{ year: '1st Year' }, { year: '2nd Year' }])}
          </tbody>
        </table>
      </div>
    </div>
  );
}
