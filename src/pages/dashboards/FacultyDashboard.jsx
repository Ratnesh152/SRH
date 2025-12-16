import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../../config';

const courseSubjects = {
  'B.SC. NURSING': {
    '1st': ['General Science', 'Communicative English', 'Applied Anatomy & Physiology', 'Applied Sociology & Psychology', 'Nursing Foundations I'],
    '2nd': ['Applied Biochemistry', 'Applied Nutrition & Dietetics', 'Nursing Foundations II', 'Health/Nursing Informatics & technology'],
    '3rd': ['Applied Microbiology, and Infection control including Safety', 'Pharmacology I & Pathology I', 'Adult Health Nursing I'],
    '4th': ['Professional values & Ethics including bioethics', 'Pharmacology II, Pathology II & Genetics', 'Adult Health Nursing II'],
    '5th': ['Child Health Nursing I', 'Mental Health Nursing I', 'Educational Technology/Nursing Education', 'Introduction to Forensic Nursing and Indian Laws', 'Community Health Nursing I'],
    '6th': ['Nursing Research and Statistics', 'Child Health Nursing II', 'Mental Health Nursing II', 'Midwifery /Obstetrics & Genecology I'],
    '7th': ['Nursing Management & Leadership', 'Community Health Nursing II', 'Midwifery and /Obstetrics & Genecology II'],
    '8th': ['Internship (Intensive practicum/ Residency posting)']
  },
  'G.N.M.': {
    '1st Year': ['Bio-Science', 'Behavioural Science', 'Fundamental of Nursing & First Aid', 'Community Health Nursing', 'English & Computer Education'],
    '2nd Year': ['Medical Surgical Nursing-I', 'Medical Surgical Nursing-II', 'Child Health Nursing', 'Mental Health Nursing', 'Midwifery and Gynecological', 'Community Health Nursing II'],
    '3rd Year': ['Integrated Supervised Internship', 'Nursing Education', 'Introduction to Research and Statistics', 'Professional Trends and Adjustment', 'Nursing Administration and Ward Management']
  },
  'A.N.M.': {
    '1st Year': ['Community Health Nursing', 'Health Promotion', 'Primary Health Care Nursing-1', 'Child Health Nursing', 'Health Center Management'],
    '2nd Year': ['Midwifery', 'Antenatal Ward', 'Intranatal Labour Room', 'Post Natal Ward', 'Neonatal Care Unit', 'Child Health', 'Community Health & Health Center Management']
  },
  'D.OPTO.': {
    '1st Year': ['Basic English', 'Basic Computer Skills', 'General Anatomy and Physiology', 'Physiological Optics and Ocular Anatomy'],
    '2nd Year': ['Mechanical Optics and Lenses', 'Community Ophthalmology', 'Drugs used in Optometry', 'Nursing Procedures']
  },
  'M.SC. NURSING': {
    '1st Year': ['Nursing Education', 'Advance Nursing Practice', 'Clinical Speciality I', 'Nursing Research & Statistics'],
    '2nd Year': ['Nursing Management', 'Clinical Speciality II']
  },
  'POST B.SC. NURSING': {
    '1st Year': ['Nursing Foundation', 'Nutrition & Dietetics', 'Bichemistry & Biophysics', 'Psychology', 'Maternal Nursing', 'Child Health Nursing', 'Microbiology', 'Medical & Surgical Nursing'],
    '2nd Year': ['Sociology', 'Community health nursing', 'Mental Health Nursing', 'Introduction to nursing education', 'Introduction to nursing administration', 'Introduction t Nursing Research & Statistics', 'Environmental Science']
  }
};

const AttendanceMarking = () => {
  const today = new Date().toISOString().split('T')[0];
  const [form, setForm] = useState({ course: '', year: '', semester: '', subject: '', date: today, lectureType: 'Lecture', lectureNo: 1 });
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [subjectStats, setSubjectStats] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      if (!form.course || !form.year) {
        setStudents([]);
        setSubjectStats([]);
        return;
      }
      if (form.course === 'B.SC. NURSING' && !form.semester) {
        setStudents([]);
        return;
      }
      try {
        const token = localStorage.getItem('token_faculty');
        let url = `${API_URL}/attendance/students?course=${encodeURIComponent(form.course)}&year=${encodeURIComponent(form.year)}`;
        if (form.semester) url += `&semester=${encodeURIComponent(form.semester)}`;
        const res = await fetch(url, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setStudents(data);
          const initialAttendance = {};
          data.forEach(s => initialAttendance[s._id] = 'Present');
          setAttendance(initialAttendance);
        }
      } catch (error) {
        console.error('Error fetching students:', error);
      }
      await fetchSubjectStats();
    };
    loadData();
  }, [form.course, form.year, form.semester]);

  const fetchSubjectStats = async () => {
    if (!form.course || !form.year) return;
    try {
      const token = localStorage.getItem('token_faculty');
      const res = await fetch(`${API_URL}/attendance/subject-stats?course=${encodeURIComponent(form.course)}&year=${encodeURIComponent(form.year)}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setSubjectStats(data);
      }
    } catch (error) {
      console.error('Error fetching subject stats:', error);
    }
  };

  const handleSubjectSelect = (subject, lectureType, nextNo) => {
    setForm({ ...form, subject, lectureType, lectureNo: nextNo });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token_faculty');
      const studentsData = students.map(s => ({ studentId: s._id, status: attendance[s._id] }));
      const res = await fetch(`${API_URL}/attendance`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ...form, students: studentsData })
      });
      if (res.ok) {
        alert('Attendance marked successfully');
        setForm({ course: '', year: '', semester: '', subject: '', date: '', lectureType: 'Lecture', lectureNo: 1 });
        setStudents([]);
        setAttendance({});
      } else {
        alert('Failed to mark attendance');
      }
    } catch (error) {
      alert('Error marking attendance');
    }
  };

  const availableSubjects = form.course && form.year ? (
    form.course === 'B.SC. NURSING' && form.semester ? 
      courseSubjects[form.course]?.[form.semester] || [] : 
      courseSubjects[form.course]?.[form.year] || []
  ) : [];

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Mark Attendance</h3>
      <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <select value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value, year: '', subject: '' })} className="px-4 py-2 border rounded" required>
            <option value="">Select Course</option>
            <option value="B.SC. NURSING">B.SC. NURSING</option>
            <option value="G.N.M.">G.N.M.</option>
            <option value="A.N.M.">A.N.M.</option>
            <option value="D.OPTO.">D.OPTO.</option>
            <option value="M.SC. NURSING">M.SC. NURSING</option>
            <option value="POST B.SC. NURSING">POST B.SC. NURSING</option>
          </select>
          <select value={form.year} onChange={(e) => { setForm({ ...form, year: e.target.value, semester: '', subject: '' }); }} className="px-4 py-2 border rounded" required>
            <option value="">Select Year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            {(form.course === 'B.SC. NURSING' || form.course === 'G.N.M.') && <option value="3rd Year">3rd Year</option>}
            {form.course === 'B.SC. NURSING' && <option value="4th Year">4th Year</option>}
          </select>
          {form.course === 'B.SC. NURSING' && form.year && (
            <select value={form.semester} onChange={(e) => setForm({ ...form, semester: e.target.value, subject: '' })} className="px-4 py-2 border rounded" required>
              <option value="">Select Semester</option>
              {form.year === '1st Year' && <><option value="1st">1st Semester</option><option value="2nd">2nd Semester</option></>}
              {form.year === '2nd Year' && <><option value="3rd">3rd Semester</option><option value="4th">4th Semester</option></>}
              {form.year === '3rd Year' && <><option value="5th">5th Semester</option><option value="6th">6th Semester</option></>}
              {form.year === '4th Year' && <><option value="7th">7th Semester</option><option value="8th">8th Semester</option></>}
            </select>
          )}
          {availableSubjects.length > 0 ? (
            <>
              <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="px-4 py-2 border rounded" required>
                <option value="">Select Subject</option>
                {availableSubjects.map(sub => <option key={sub} value={sub}>{sub}</option>)}
                <option value="__other__">Other (Type manually)</option>
              </select>
              {form.subject === '__other__' && (
                <input type="text" placeholder="Enter Subject Name" onChange={(e) => setForm({ ...form, subject: e.target.value })} className="px-4 py-2 border rounded" required />
              )}
            </>
          ) : (
            <input type="text" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="px-4 py-2 border rounded" required />
          )}
          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="px-4 py-2 border rounded" required />
          <select value={form.lectureType} onChange={(e) => setForm({ ...form, lectureType: e.target.value })} className="px-4 py-2 border rounded">
            <option value="Lecture">Lecture</option>
            <option value="Lab">Lab</option>
          </select>
          <input type="number" placeholder="Lecture/Lab No" value={form.lectureNo} onChange={(e) => setForm({ ...form, lectureNo: e.target.value })} className="px-4 py-2 border rounded" min="1" required />
        </div>
      </form>

      {subjectStats.length > 0 && (
        <div className="mb-6">
          <h4 className="font-semibold mb-3">Subject Statistics</h4>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left">Subject</th>
                  <th className="px-4 py-2 text-center">Type</th>
                  <th className="px-4 py-2 text-center">Total Done</th>
                  <th className="px-4 py-2 text-center">Next No</th>
                  <th className="px-4 py-2 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {subjectStats.map((stat, idx) => (
                  <tr key={idx} className="border-t">
                    <td className="px-4 py-2">{stat.subject}</td>
                    <td className="px-4 py-2 text-center">{stat.lectureType}</td>
                    <td className="px-4 py-2 text-center">{stat.totalLectures}</td>
                    <td className="px-4 py-2 text-center font-semibold">{stat.totalLectures + 1}</td>
                    <td className="px-4 py-2 text-center">
                      <button type="button" onClick={() => handleSubjectSelect(stat.subject, stat.lectureType, stat.totalLectures + 1)} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">Select</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {students.length > 0 && (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">Enrollment No</th>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-center">Attendance</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => (
                <tr key={student._id} className="border-t">
                  <td className="px-4 py-2">{student.enrollmentNo}</td>
                  <td className="px-4 py-2">{student.name}</td>
                  <td className="px-4 py-2 text-center">
                    <select value={attendance[student._id]} onChange={(e) => setAttendance({ ...attendance, [student._id]: e.target.value })} className="px-3 py-1 border rounded">
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button type="submit" onClick={handleSubmit} className="btn btn-primary mt-4">Submit Attendance</button>
        </div>
      )}
    </div>
  );
};

export default function FacultyDashboard() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('personal');
  const [materials, setMaterials] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [facultyProfile, setFacultyProfile] = useState(null);
  const [uploadForm, setUploadForm] = useState({ title: '', type: 'Notes', subject: '', semester: '', year: '', course: '', file: null });
  const isBscNursing = uploadForm.course === 'B.SC. NURSING';

  const getYearKey = (course, year) => {
    if (course === 'B.SC. NURSING') return year;
    return year;
  };

  const availableSubjects = uploadForm.course && uploadForm.year ? (
    uploadForm.course === 'B.SC. NURSING' && uploadForm.semester ? 
      courseSubjects[uploadForm.course]?.[uploadForm.semester] || [] : 
      courseSubjects[uploadForm.course]?.[getYearKey(uploadForm.course, uploadForm.year)] || []
  ) : [];
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user_faculty');
    if (!userData) {
      navigate('/login');
      return;
    }
    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'faculty') {
      navigate('/login');
      return;
    }
    setUser(parsedUser);
    fetchMaterials();
    fetchSchedules();
    fetchFacultyProfile();
  }, [navigate]);

  const fetchMaterials = async () => {
    try {
      const token = localStorage.getItem('token_faculty');
      const res = await fetch(`${API_URL}/materials`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setMaterials(data);
      }
    } catch (error) {
      console.error('Error fetching materials:', error);
    }
  };

  const fetchSchedules = async () => {
    try {
      const token = localStorage.getItem('token_faculty');
      const res = await fetch(`${API_URL}/schedules`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setSchedules(data);
      }
    } catch (error) {
      console.error('Error fetching schedules:', error);
    }
  };

  const fetchFacultyProfile = async () => {
    try {
      const token = localStorage.getItem('token_faculty');
      const res = await fetch(`${API_URL}/faculty/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setFacultyProfile(data);
      }
    } catch (error) {
      console.error('Error fetching faculty profile:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token_faculty');
    localStorage.removeItem('user_faculty');
    navigate('/login');
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token_faculty');
      const formData = new FormData();
      formData.append('title', uploadForm.title);
      formData.append('subject', uploadForm.subject);
      formData.append('type', uploadForm.type);
      formData.append('course', uploadForm.course);
      formData.append('year', uploadForm.year);
      if (isBscNursing && uploadForm.semester) {
        formData.append('semester', uploadForm.semester);
      } else {
        formData.append('semester', '');
      }
      if (uploadForm.file) {
        formData.append('file', uploadForm.file);
      }
      
      const res = await fetch(`${API_URL}/materials`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData
      });
      
      if (res.ok) {
        alert('Material uploaded successfully!');
        setUploadForm({ title: '', type: 'Notes', subject: '', semester: '', year: '', course: '', file: null });
        e.target.reset();
        fetchMaterials();
      } else {
        const error = await res.json();
        alert('Failed to upload material: ' + (error.message || 'Unknown error'));
      }
    } catch (error) {
      alert('Error uploading material: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this material?')) return;
    try {
      const token = localStorage.getItem('token_faculty');
      const res = await fetch(`${API_URL}/materials/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        alert('Material deleted successfully');
        fetchMaterials();
      }
    } catch (error) {
      alert('Error deleting material');
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="/images/logo.png" alt="Logo" className="w-12 h-12" />
            <h1 className="text-2xl font-bold text-primary">Faculty Portal</h1>
          </div>
          <button onClick={handleLogout} className="btn btn-primary">Logout</button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="flex border-b overflow-x-auto">
            {['personal', 'materials', 'attendance', 'myschedule', 'elibrary'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-3 font-medium capitalize ${activeTab === tab ? 'border-b-2 border-primary text-primary' : 'text-gray-600'}`}>
                {tab === 'myschedule' ? 'My Schedule' : tab === 'elibrary' ? 'E-Library' : tab}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === 'personal' && (
              <div>
                {facultyProfile ? (
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <img src={facultyProfile.photo ? `${API_URL.replace('/api', '')}${facultyProfile.photo}` : '/images/default-avatar.jpg'} alt={facultyProfile.name} className="w-40 h-40 rounded-lg object-cover border-4 border-blue-100" />
                    </div>
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div><span className="font-semibold">Name:</span> <span>{facultyProfile.name}</span></div>
                      <div><span className="font-semibold">Employee ID:</span> <span>{facultyProfile.empId}</span></div>
                      <div><span className="font-semibold">Phone:</span> <span>{facultyProfile.phone}</span></div>
                      <div><span className="font-semibold">Email:</span> <span>{facultyProfile.email}</span></div>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-600">Loading profile...</p>
                )}
              </div>
            )}

            {activeTab === 'attendance' && (
              <AttendanceMarking />
            )}

            {activeTab === 'materials' && (
              <div>
                <form onSubmit={handleUpload} className="mb-6 p-4 bg-gray-50 rounded">
                  <h3 className="font-semibold mb-4">Upload Course Material</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input type="text" placeholder="Material Title" value={uploadForm.title} onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })} className="px-4 py-2 border rounded" required />
                    <select value={uploadForm.type} onChange={(e) => setUploadForm({ ...uploadForm, type: e.target.value })} className="px-4 py-2 border rounded">
                      <option value="Notes">Notes</option>
                      <option value="Assignment">Assignment</option>
                    </select>
                    <select value={uploadForm.course} onChange={(e) => setUploadForm({ ...uploadForm, course: e.target.value, semester: '', year: '', subject: '' })} className="px-4 py-2 border rounded" required>
                      <option value="">Select Course</option>
                      <option value="B.SC. NURSING">B.SC. NURSING</option>
                      <option value="G.N.M.">G.N.M.</option>
                      <option value="A.N.M.">A.N.M.</option>
                      <option value="D.OPTO.">D.OPTO.</option>
                      <option value="M.SC. NURSING">M.SC. NURSING</option>
                      <option value="POST B.SC. NURSING">POST B.SC. NURSING</option>
                    </select>
                    
                    <select value={uploadForm.year} onChange={(e) => setUploadForm({ ...uploadForm, year: e.target.value, subject: '' })} className="px-4 py-2 border rounded" required>
                      <option value="">Select Year</option>
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      {(uploadForm.course === 'B.SC. NURSING' || uploadForm.course === 'G.N.M.') && <option value="3rd Year">3rd Year</option>}
                      {uploadForm.course === 'B.SC. NURSING' && <option value="4th Year">4th Year</option>}
                    </select>
                    {isBscNursing && uploadForm.year && (
                      <select value={uploadForm.semester} onChange={(e) => setUploadForm({ ...uploadForm, semester: e.target.value, subject: '' })} className="px-4 py-2 border rounded" required>
                        <option value="">Select Semester</option>
                        {uploadForm.year === '1st Year' && <><option value="1st">1st Semester</option><option value="2nd">2nd Semester</option></>}
                        {uploadForm.year === '2nd Year' && <><option value="3rd">3rd Semester</option><option value="4th">4th Semester</option></>}
                        {uploadForm.year === '3rd Year' && <><option value="5th">5th Semester</option><option value="6th">6th Semester</option></>}
                        {uploadForm.year === '4th Year' && <><option value="7th">7th Semester</option><option value="8th">8th Semester</option></>}
                      </select>
                    )}
                    {availableSubjects.length > 0 ? (
                      <select value={uploadForm.subject} onChange={(e) => setUploadForm({ ...uploadForm, subject: e.target.value })} className="px-4 py-2 border rounded" required>
                        <option value="">Select Subject</option>
                        {availableSubjects.map(sub => <option key={sub} value={sub}>{sub}</option>)}
                        <option value="__other__">Other (Type manually)</option>
                      </select>
                    ) : (
                      <input type="text" placeholder="Subject" value={uploadForm.subject} onChange={(e) => setUploadForm({ ...uploadForm, subject: e.target.value })} className="px-4 py-2 border rounded" required />
                    )}
                    {uploadForm.subject === '__other__' && (
                      <input type="text" placeholder="Enter Subject Name" onChange={(e) => setUploadForm({ ...uploadForm, subject: e.target.value })} className="px-4 py-2 border rounded" required />
                    )}
                    <input type="file" onChange={(e) => setUploadForm({ ...uploadForm, file: e.target.files[0] })} className="px-4 py-2 border rounded" required />
                  </div>
                  <button type="submit" className="mt-4 btn btn-primary">Upload</button>
                </form>
                <h3 className="font-semibold mb-3">Uploaded Materials</h3>
                <div className="space-y-2">
                  {materials.map((material) => (
                    <div key={material._id} className="flex justify-between items-center border p-3 rounded">
                      <div>
                        <p className="font-semibold">{material.title}</p>
                        <p className="text-sm text-gray-600">{material.course} - {material.subject} - {material.type} - {material.semester} - {material.year}</p>
                        <p className="text-xs text-gray-500">{new Date(material.createdAt).toLocaleDateString()}</p>
                      </div>
                      <button onClick={() => handleDelete(material._id)} className="text-red-600 hover:underline">Delete</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'elibrary' && (
              <div className="text-center py-8">
                <i className="fas fa-book-reader text-6xl text-primary mb-4"></i>
                <p className="text-gray-600 mb-4">Access digital books and resources</p>
                <button onClick={() => navigate('/faculty/elibrary')} className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90">
                  <i className="fas fa-arrow-right mr-2"></i>Go to E-Library
                </button>
              </div>
            )}

            {activeTab === 'myschedule' && (
              <div className="space-y-3">
                {schedules.length > 0 ? (
                  schedules.map((schedule) => (
                    <div key={schedule._id} className="border p-4 rounded">
                      <h4 className="font-semibold text-lg">{schedule.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">Uploaded: {new Date(schedule.createdAt).toLocaleDateString()}</p>
                      <a href={`${API_URL.replace('/api', '')}${schedule.file}`} download className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 inline-block">Download Schedule</a>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-600">No schedules available</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
