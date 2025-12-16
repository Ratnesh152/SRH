import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_URL } from '../../config';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [student, setStudent] = useState(null);
  const [notes, setNotes] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [syllabusList, setSyllabusList] = useState([]);
  const [myAttendance, setMyAttendance] = useState([]);
  const [attendanceStats, setAttendanceStats] = useState({});
  const [filters, setFilters] = useState({ semester: '', subject: '', type: '' });
  const [attendanceFilters, setAttendanceFilters] = useState({ semester: '', subject: '' });
  const [dbFeeStructures, setDbFeeStructures] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token_student');
        if (!token) {
          navigate('/login');
          return;
        }
        const res = await fetch(`${API_URL}/students/profile`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setStudent(data);
        } else {
          navigate('/login');
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    };
    
    const fetchMaterials = async () => {
      try {
        const token = localStorage.getItem('token_student');
        const res = await fetch(`${API_URL}/materials`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setNotes(data);
        }
      } catch (error) {
        console.error('Error fetching materials:', error);
      }
    };

    const fetchSchedules = async () => {
      try {
        const token = localStorage.getItem('token_student');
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

    const fetchSyllabus = async () => {
      try {
        const token = localStorage.getItem('token_student');
        const res = await fetch(`${API_URL}/syllabus`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setSyllabusList(data);
        }
      } catch (error) {
        console.error('Error fetching syllabus:', error);
      }
    };
    
    fetchProfile();
    fetchMaterials();
    fetchSchedules();
    fetchSyllabus();
  }, [navigate]);

  useEffect(() => {
    if (student) {
      fetchMyAttendance();
      fetchFeeStructures();
    }
  }, [student]);

  useEffect(() => {
    if (student && myAttendance.length > 0) {
      calculateStats(myAttendance, student._id);
    }
  }, [attendanceFilters.semester, myAttendance, student]);

  const fetchFeeStructures = async () => {
    try {
      const token = localStorage.getItem('token_student');
      const res = await fetch(`${API_URL}/fees/structure?courseName=${student.courseName}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setDbFeeStructures(data);
      }
    } catch (error) {
      console.error('Error fetching fee structures:', error);
    }
  };

  const fetchMyAttendance = async () => {
    if (!student) return;
    try {
      const token = localStorage.getItem('token_student');
      const res = await fetch(`${API_URL}/attendance/my-attendance`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setMyAttendance(data);
        calculateStats(data, student._id);
      }
    } catch (error) {
      console.error('Error fetching attendance:', error);
    }
  };

  const calculateStats = (attendanceData, studentId) => {
    const stats = {};
    attendanceData.forEach(record => {
      const studentRecord = record.students.find(s => s.studentId === studentId);
      if (studentRecord) {
        if (attendanceFilters.semester && record.semester !== attendanceFilters.semester) return;
        if (!stats[record.subject]) {
          stats[record.subject] = { total: 0, present: 0 };
        }
        stats[record.subject].total++;
        if (studentRecord.status === 'Present') stats[record.subject].present++;
      }
    });
    Object.keys(stats).forEach(subject => {
      stats[subject].percentage = ((stats[subject].present / stats[subject].total) * 100).toFixed(1);
    });
    setAttendanceStats(stats);
  };

  const handleLogout = () => {
    localStorage.removeItem('token_student');
    localStorage.removeItem('user_student');
    navigate('/login');
  };

  if (!student) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  const mockStudent = {
    photo: '/images/default-avatar.jpg',
    name: 'Rahul Kumar',
    dob: '15/08/2003',
    gender: 'Male',
    phone: '9876543210',
    email: 'rahul.kumar@example.com',
    fatherName: 'Rajesh Kumar',
    motherName: 'Sunita Devi',
    parentPhone: '9876543211',
    address: '123, MG Road, Patna, Bihar - 800001',
    enrollmentNo: 'SRH2023001',
    semester: '4th',
    year: '2nd Year',
    courseName: 'General Nursing and Midwifery (GNM)'
  };

  // Mock data for sections not yet implemented
  const attendance = [
    { subject: 'Anatomy & Physiology', total: 45, present: 42, percentage: 93.3 },
    { subject: 'Fundamentals of Nursing', total: 40, present: 38, percentage: 95.0 },
    { subject: 'Medical Surgical Nursing', total: 50, present: 45, percentage: 90.0 },
    { subject: 'Community Health Nursing', total: 35, present: 33, percentage: 94.3 }
  ];

  const isBscNursing = student?.courseName === 'B.SC. NURSING';
  const isGnm = student?.courseName === 'G.N.M.';
  const isAnm = student?.courseName === 'A.N.M.';
  const isDopto = student?.courseName === 'D.OPTO.';

  const getFeeFromDb = (year, semester = null) => {
    const dbFee = dbFeeStructures.find(f => f.year === year && (!semester || f.semester === semester));
    if (dbFee) {
      const total = (dbFee.tuition || 0) + (dbFee.admission || 0) + (dbFee.exam || 0) + (dbFee.affiliation || 0) + (dbFee.misc || 0);
      return { ...dbFee, total };
    }
    
    // Fallback defaults
    if (isBscNursing) {
      const semIdx = ['1st Semester', '2nd Semester', '3rd Semester', '4th Semester', '5th Semester', '6th Semester', '7th Semester', '8th Semester'].indexOf(semester);
      return { tuition: 40000, admission: semIdx === 0 ? 10000 : 0, affiliation: semIdx % 2 === 0 ? 5000 : 0, misc: semIdx % 2 === 0 ? 0 : 15000, exam: 0, total: 55000 };
    } else if (isGnm) {
      const yearIdx = ['1st Year', '2nd Year', '3rd Year'].indexOf(year);
      return { tuition: 54000, admission: yearIdx === 0 ? 10000 : 0, exam: 3500, affiliation: 3500, misc: yearIdx === 0 ? 39000 : yearIdx === 1 ? 49000 : 44000, total: yearIdx === 2 ? 105000 : 110000 };
    } else if (isAnm) {
      const yearIdx = ['1st Year', '2nd Year'].indexOf(year);
      return { tuition: 36000, admission: yearIdx === 0 ? 10000 : 0, exam: 5000, affiliation: 3500, misc: yearIdx === 0 ? 65500 : 60500, total: yearIdx === 0 ? 120000 : 105000 };
    } else if (isDopto) {
      const yearIdx = ['1st Year', '2nd Year'].indexOf(year);
      return { tuition: 18000, admission: yearIdx === 0 ? 10000 : 0, exam: 4000, affiliation: 500, misc: yearIdx === 0 ? 12500 : 22500, total: 45000 };
    }
    return { tuition: 0, admission: 0, exam: 0, affiliation: 0, misc: 0, total: 0 };
  };

  const bscNursingFeeStructure = ['1st Semester', '2nd Semester', '3rd Semester', '4th Semester', '5th Semester', '6th Semester', '7th Semester', '8th Semester'].map((sem, idx) => {
    const year = idx < 2 ? '1st Year' : idx < 4 ? '2nd Year' : idx < 6 ? '3rd Year' : '4th Year';
    return { semester: sem, year, ...getFeeFromDb(year, sem) };
  });

  const gnmFeeStructure = ['1st Year', '2nd Year', '3rd Year'].map(year => ({ year, ...getFeeFromDb(year) }));
  const anmFeeStructure = ['1st Year', '2nd Year'].map(year => ({ year, ...getFeeFromDb(year) }));
  const doptoFeeStructure = ['1st Year', '2nd Year'].map(year => ({ year, ...getFeeFromDb(year) }));

  const fees = isBscNursing ? bscNursingFeeStructure.map((fee, index) => ({
    ...fee,
    paid: index < 2 ? fee.total : index === 2 ? 30000 : 0,
    due: index < 2 ? 0 : index === 2 ? 25000 : fee.total,
    status: index < 2 ? 'Paid' : index === 2 ? 'Partial' : 'Pending',
    date: index < 2 ? '15/07/2023' : index === 2 ? '20/07/2024' : '-'
  })) : isGnm ? gnmFeeStructure.map((fee, index) => ({
    ...fee,
    paid: index === 0 ? fee.total : index === 1 ? 60000 : 0,
    due: index === 0 ? 0 : index === 1 ? 50000 : fee.total,
    status: index === 0 ? 'Paid' : index === 1 ? 'Partial' : 'Pending',
    date: index === 0 ? '15/07/2023' : index === 1 ? '20/07/2024' : '-'
  })) : isAnm ? anmFeeStructure.map((fee, index) => ({
    ...fee,
    paid: index === 0 ? fee.total : 0,
    due: index === 0 ? 0 : fee.total,
    status: index === 0 ? 'Paid' : 'Pending',
    date: index === 0 ? '15/07/2023' : '-'
  })) : isDopto ? doptoFeeStructure.map((fee, index) => ({
    ...fee,
    paid: index === 0 ? fee.total : 0,
    due: index === 0 ? 0 : fee.total,
    status: index === 0 ? 'Paid' : 'Pending',
    date: index === 0 ? '15/07/2023' : '-'
  })) : [];

  const filteredNotes = notes.filter(note => {
    // Filter by student's course and year
    if (student && note.course !== student.courseName) return false;
    if (student && note.year !== student.year) return false;
    // Additional filters
    if (filters.semester && note.semester !== filters.semester) return false;
    if (filters.subject && note.subject !== filters.subject) return false;
    if (filters.type && note.type !== filters.type) return false;
    return true;
  });

  const subjects = [...new Set(notes.map(n => n.subject))];
  const semesters = [...new Set(notes.map(n => n.semester))];

  const results = [
    { semester: '1st Semester', year: '2023', sgpa: 8.5, percentage: 85, status: 'Pass' },
    { semester: '2nd Semester', year: '2024', sgpa: 8.8, percentage: 88, status: 'Pass' },
    { semester: '3rd Semester', year: '2024', sgpa: 8.2, percentage: 82, status: 'Pass' },
    { semester: '4th Semester', year: '2025', sgpa: '-', percentage: '-', status: 'Awaited' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="/images/logo.png" alt="Logo" className="w-10 h-10" />
            <h1 className="text-2xl font-bold">Student Portal</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm">{student.name}</span>
            <button onClick={handleLogout} className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-gray-100">Logout</button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="flex border-b overflow-x-auto">
            {['profile', 'attendance', 'fees', 'notes', 'schedule', 'syllabus', 'results', 'elibrary'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-medium capitalize whitespace-nowrap ${
                  activeTab === tab ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {tab === 'notes' ? 'Notes & Assignments' : tab === 'schedule' ? 'My Schedule' : tab === 'syllabus' ? 'Syllabus' : tab === 'elibrary' ? 'E-Library' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Profile Section */}
        {activeTab === 'profile' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Student Profile</h2>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <img src={student.photo ? `${API_URL.replace('/api', '')}${student.photo}` : '/images/default-avatar.jpg'} alt={student.name} className="w-40 h-40 rounded-lg object-cover border-4 border-blue-100" />
              </div>
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><span className="font-semibold text-gray-700">Name:</span> <span className="text-gray-600">{student.name}</span></div>
                <div><span className="font-semibold text-gray-700">Enrollment No:</span> <span className="text-gray-600">{student.enrollmentNo}</span></div>
                <div><span className="font-semibold text-gray-700">Date of Birth:</span> <span className="text-gray-600">{student.dob}</span></div>
                <div><span className="font-semibold text-gray-700">Gender:</span> <span className="text-gray-600">{student.gender}</span></div>
                <div><span className="font-semibold text-gray-700">Phone:</span> <span className="text-gray-600">{student.phone}</span></div>
                <div><span className="font-semibold text-gray-700">Email:</span> <span className="text-gray-600">{student.email}</span></div>
                <div><span className="font-semibold text-gray-700">Father's Name:</span> <span className="text-gray-600">{student.fatherName}</span></div>
                <div><span className="font-semibold text-gray-700">Mother's Name:</span> <span className="text-gray-600">{student.motherName}</span></div>
                <div><span className="font-semibold text-gray-700">Parent Phone:</span> <span className="text-gray-600">{student.parentPhone}</span></div>
                <div><span className="font-semibold text-gray-700">Course:</span> <span className="text-gray-600">{student.courseName}</span></div>
                <div><span className="font-semibold text-gray-700">Semester:</span> <span className="text-gray-600">{student.semester}</span></div>
                <div><span className="font-semibold text-gray-700">Year:</span> <span className="text-gray-600">{student.year}</span></div>
                <div className="md:col-span-2"><span className="font-semibold text-gray-700">Address:</span> <span className="text-gray-600">{student.address}</span></div>
              </div>
            </div>
          </div>
        )}

        {/* Attendance Section */}
        {activeTab === 'attendance' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Attendance</h2>
            
            {/* Attendance Filters */}
            <div className={`grid grid-cols-1 ${isBscNursing ? 'md:grid-cols-2' : 'md:grid-cols-1'} gap-4 mb-6 p-4 bg-gray-50 rounded`}>
              {isBscNursing && (
                <select value={attendanceFilters.semester} onChange={(e) => setAttendanceFilters({...attendanceFilters, semester: e.target.value})} className="px-4 py-2 border rounded">
                  <option value="">All Semesters</option>
                  {[...new Set(myAttendance.map(a => a.semester).filter(Boolean))].sort().map(sem => <option key={sem} value={sem}>{sem}</option>)}
                </select>
              )}
              <select value={attendanceFilters.subject} onChange={(e) => setAttendanceFilters({...attendanceFilters, subject: e.target.value})} className="px-4 py-2 border rounded">
                <option value="">All Subjects</option>
                {Object.keys(attendanceStats).map(sub => <option key={sub} value={sub}>{sub}</option>)}
              </select>
            </div>
            
            {Object.keys(attendanceStats).length > 0 ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700">Total Classes</h3>
                    <p className="text-3xl font-bold text-blue-600">{Object.entries(attendanceStats).filter(([subject]) => !attendanceFilters.subject || subject === attendanceFilters.subject).reduce((sum, [, s]) => sum + s.total, 0)}</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700">Total Present</h3>
                    <p className="text-3xl font-bold text-green-600">{Object.entries(attendanceStats).filter(([subject]) => !attendanceFilters.subject || subject === attendanceFilters.subject).reduce((sum, [, s]) => sum + s.present, 0)}</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700">Overall Percentage</h3>
                    <p className="text-3xl font-bold text-purple-600">
                      {(() => {
                        const filtered = Object.entries(attendanceStats).filter(([subject]) => !attendanceFilters.subject || subject === attendanceFilters.subject);
                        const totalPresent = filtered.reduce((sum, [, s]) => sum + s.present, 0);
                        const totalClasses = filtered.reduce((sum, [, s]) => sum + s.total, 0);
                        return totalClasses > 0 ? ((totalPresent / totalClasses) * 100).toFixed(1) : 0;
                      })()}%
                    </p>
                  </div>
                </div>
                <div className="overflow-x-auto mb-6">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 text-left text-gray-700">Subject</th>
                        <th className="px-4 py-3 text-center text-gray-700">Total Classes</th>
                        <th className="px-4 py-3 text-center text-gray-700">Present</th>
                        <th className="px-4 py-3 text-center text-gray-700">Percentage</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(attendanceStats).filter(([subject]) => !attendanceFilters.subject || subject === attendanceFilters.subject).map(([subject, stats]) => (
                        <tr key={subject} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-3 text-gray-800">{subject}</td>
                          <td className="px-4 py-3 text-center text-gray-600">{stats.total}</td>
                          <td className="px-4 py-3 text-center text-gray-600">{stats.present}</td>
                          <td className="px-4 py-3 text-center">
                            <span className={`font-semibold ${stats.percentage >= 75 ? 'text-green-600' : 'text-red-600'}`}>
                              {stats.percentage}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h3 className="text-xl font-bold mb-4 text-gray-800">Attendance Details</h3>
                <div className="space-y-2">
                  {myAttendance.filter(record => {
                    if (attendanceFilters.semester && record.semester !== attendanceFilters.semester) return false;
                    if (attendanceFilters.subject && record.subject !== attendanceFilters.subject) return false;
                    return true;
                  }).map((record) => {
                    const myRecord = record.students.find(s => s.studentId === student?._id);
                    return (
                      <div key={record._id} className="border p-3 rounded flex justify-between items-center">
                        <div>
                          <p className="font-semibold">{record.subject} - {record.lectureType} {record.lectureNo}</p>
                          <p className="text-sm text-gray-600">{new Date(record.date).toLocaleDateString()}{record.semester && ` • ${record.semester}`}</p>
                        </div>
                        <span className={`px-3 py-1 rounded text-sm font-medium ${myRecord?.status === 'Present' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {myRecord?.status}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <p className="text-gray-600">No attendance records found</p>
            )}
          </div>
        )}

        {/* Fees Section */}
        {activeTab === 'fees' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Fee Details - {student.courseName} (2025-26)</h2>
            
            {isBscNursing && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700 text-sm">Total Course Fee</h3>
                    <p className="text-2xl font-bold text-blue-600">₹{fees.reduce((sum, f) => sum + f.total, 0).toLocaleString()}</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700 text-sm">Total Paid</h3>
                    <p className="text-2xl font-bold text-green-600">₹{fees.reduce((sum, f) => sum + f.paid, 0).toLocaleString()}</p>
                  </div>
                  <div className="bg-red-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700 text-sm">Total Due</h3>
                    <p className="text-2xl font-bold text-red-600">₹{fees.reduce((sum, f) => sum + f.due, 0).toLocaleString()}</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700 text-sm">Per Semester</h3>
                    <p className="text-2xl font-bold text-purple-600">₹55,000</p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 text-left text-gray-700">Semester</th>
                        <th className="px-4 py-3 text-left text-gray-700">Year</th>
                        <th className="px-4 py-3 text-right text-gray-700">Tuition</th>
                        <th className="px-4 py-3 text-right text-gray-700">Admission</th>
                        <th className="px-4 py-3 text-right text-gray-700">Affiliation</th>
                        <th className="px-4 py-3 text-right text-gray-700">Misc</th>
                        <th className="px-4 py-3 text-right text-gray-700">Total</th>
                        <th className="px-4 py-3 text-right text-gray-700">Paid</th>
                        <th className="px-4 py-3 text-right text-gray-700">Due</th>
                        <th className="px-4 py-3 text-center text-gray-700">Status</th>
                        <th className="px-4 py-3 text-center text-gray-700">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fees.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-3 text-gray-800">{item.semester}</td>
                          <td className="px-4 py-3 text-gray-600">{item.year}</td>
                          <td className="px-4 py-3 text-right text-gray-600">₹{item.tuition.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-gray-600">{item.admission ? `₹${item.admission.toLocaleString()}` : '-'}</td>
                          <td className="px-4 py-3 text-right text-gray-600">{item.affiliation ? `₹${item.affiliation.toLocaleString()}` : '-'}</td>
                          <td className="px-4 py-3 text-right text-gray-600">{item.misc ? `₹${item.misc.toLocaleString()}` : '-'}</td>
                          <td className="px-4 py-3 text-right font-semibold text-gray-800">₹{item.total.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-green-600">₹{item.paid.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-red-600">₹{item.due.toLocaleString()}</td>
                          <td className="px-4 py-3 text-center">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              item.status === 'Paid' ? 'bg-green-100 text-green-700' :
                              item.status === 'Partial' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {item.status !== 'Paid' && <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">Pay Now</button>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-gray-100 font-semibold">
                      <tr>
                        <td colSpan="6" className="px-4 py-3 text-right">GRAND TOTAL</td>
                        <td className="px-4 py-3 text-right">₹{fees.reduce((sum, f) => sum + f.total, 0).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right text-green-600">₹{fees.reduce((sum, f) => sum + f.paid, 0).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right text-red-600">₹{fees.reduce((sum, f) => sum + f.due, 0).toLocaleString()}</td>
                        <td></td>
                        <td></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-500">
                  <p className="text-sm text-gray-700"><strong>Note:</strong> Fee structure for B.SC. NURSING Academic Year 2025-26. Each semester fee is ₹55,000. Yearly fee: ₹1,10,000</p>
                </div>
              </>
            )}

            {isGnm && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700 text-sm">Total Course Fee</h3>
                    <p className="text-2xl font-bold text-blue-600">₹{fees.reduce((sum, f) => sum + f.total, 0).toLocaleString()}</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700 text-sm">Total Paid</h3>
                    <p className="text-2xl font-bold text-green-600">₹{fees.reduce((sum, f) => sum + f.paid, 0).toLocaleString()}</p>
                  </div>
                  <div className="bg-red-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700 text-sm">Total Due</h3>
                    <p className="text-2xl font-bold text-red-600">₹{fees.reduce((sum, f) => sum + f.due, 0).toLocaleString()}</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700 text-sm">Per Year (Avg)</h3>
                    <p className="text-2xl font-bold text-purple-600">₹1,08,333</p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 text-left text-gray-700">Year</th>
                        <th className="px-4 py-3 text-right text-gray-700">Tuition Fee</th>
                        <th className="px-4 py-3 text-right text-gray-700">Admission Fee</th>
                        <th className="px-4 py-3 text-right text-gray-700">Exam Fee</th>
                        <th className="px-4 py-3 text-right text-gray-700">Affiliation Fee</th>
                        <th className="px-4 py-3 text-right text-gray-700">Misc Charges</th>
                        <th className="px-4 py-3 text-right text-gray-700">Total</th>
                        <th className="px-4 py-3 text-right text-gray-700">Paid</th>
                        <th className="px-4 py-3 text-right text-gray-700">Due</th>
                        <th className="px-4 py-3 text-center text-gray-700">Status</th>
                        <th className="px-4 py-3 text-center text-gray-700">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fees.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-3 text-gray-800">{item.year}</td>
                          <td className="px-4 py-3 text-right text-gray-600">₹{item.tuition.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-gray-600">{item.admission ? `₹${item.admission.toLocaleString()}` : '-'}</td>
                          <td className="px-4 py-3 text-right text-gray-600">₹{item.exam.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-gray-600">₹{item.affiliation.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-gray-600">₹{item.misc.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right font-semibold text-gray-800">₹{item.total.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-green-600">₹{item.paid.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-red-600">₹{item.due.toLocaleString()}</td>
                          <td className="px-4 py-3 text-center">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              item.status === 'Paid' ? 'bg-green-100 text-green-700' :
                              item.status === 'Partial' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {item.status !== 'Paid' && <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">Pay Now</button>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-gray-100 font-semibold">
                      <tr>
                        <td colSpan="6" className="px-4 py-3 text-right">GRAND TOTAL</td>
                        <td className="px-4 py-3 text-right">₹{fees.reduce((sum, f) => sum + f.total, 0).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right text-green-600">₹{fees.reduce((sum, f) => sum + f.paid, 0).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right text-red-600">₹{fees.reduce((sum, f) => sum + f.due, 0).toLocaleString()}</td>
                        <td></td>
                        <td></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-500">
                  <p className="text-sm text-gray-700"><strong>Note:</strong> Fee structure for G.N.M. Academic Year 2025-26. Annual fees: 1st & 2nd Year - ₹1,10,000, 3rd Year - ₹1,05,000</p>
                </div>
              </>
            )}

            {isAnm && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700 text-sm">Total Course Fee</h3>
                    <p className="text-2xl font-bold text-blue-600">₹{fees.reduce((sum, f) => sum + f.total, 0).toLocaleString()}</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700 text-sm">Total Paid</h3>
                    <p className="text-2xl font-bold text-green-600">₹{fees.reduce((sum, f) => sum + f.paid, 0).toLocaleString()}</p>
                  </div>
                  <div className="bg-red-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700 text-sm">Total Due</h3>
                    <p className="text-2xl font-bold text-red-600">₹{fees.reduce((sum, f) => sum + f.due, 0).toLocaleString()}</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700 text-sm">Per Year (Avg)</h3>
                    <p className="text-2xl font-bold text-purple-600">₹1,12,500</p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 text-left text-gray-700">Year</th>
                        <th className="px-4 py-3 text-right text-gray-700">Tuition Fee</th>
                        <th className="px-4 py-3 text-right text-gray-700">Admission Fee</th>
                        <th className="px-4 py-3 text-right text-gray-700">Exam Fee</th>
                        <th className="px-4 py-3 text-right text-gray-700">Affiliation Fee</th>
                        <th className="px-4 py-3 text-right text-gray-700">Misc Charges</th>
                        <th className="px-4 py-3 text-right text-gray-700">Total</th>
                        <th className="px-4 py-3 text-right text-gray-700">Paid</th>
                        <th className="px-4 py-3 text-right text-gray-700">Due</th>
                        <th className="px-4 py-3 text-center text-gray-700">Status</th>
                        <th className="px-4 py-3 text-center text-gray-700">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fees.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-3 text-gray-800">{item.year}</td>
                          <td className="px-4 py-3 text-right text-gray-600">₹{item.tuition.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-gray-600">{item.admission ? `₹${item.admission.toLocaleString()}` : '-'}</td>
                          <td className="px-4 py-3 text-right text-gray-600">₹{item.exam.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-gray-600">₹{item.affiliation.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-gray-600">₹{item.misc.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right font-semibold text-gray-800">₹{item.total.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-green-600">₹{item.paid.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-red-600">₹{item.due.toLocaleString()}</td>
                          <td className="px-4 py-3 text-center">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              item.status === 'Paid' ? 'bg-green-100 text-green-700' :
                              item.status === 'Partial' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {item.status !== 'Paid' && <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">Pay Now</button>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-gray-100 font-semibold">
                      <tr>
                        <td colSpan="6" className="px-4 py-3 text-right">GRAND TOTAL</td>
                        <td className="px-4 py-3 text-right">₹{fees.reduce((sum, f) => sum + f.total, 0).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right text-green-600">₹{fees.reduce((sum, f) => sum + f.paid, 0).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right text-red-600">₹{fees.reduce((sum, f) => sum + f.due, 0).toLocaleString()}</td>
                        <td></td>
                        <td></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-500">
                  <p className="text-sm text-gray-700"><strong>Note:</strong> Fee structure for A.N.M. Academic Year 2025-26. Annual fees: 1st Year - ₹1,20,000, 2nd Year - ₹1,05,000</p>
                </div>
              </>
            )}

            {isDopto && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700 text-sm">Total Course Fee</h3>
                    <p className="text-2xl font-bold text-blue-600">₹{fees.reduce((sum, f) => sum + f.total, 0).toLocaleString()}</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700 text-sm">Total Paid</h3>
                    <p className="text-2xl font-bold text-green-600">₹{fees.reduce((sum, f) => sum + f.paid, 0).toLocaleString()}</p>
                  </div>
                  <div className="bg-red-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700 text-sm">Total Due</h3>
                    <p className="text-2xl font-bold text-red-600">₹{fees.reduce((sum, f) => sum + f.due, 0).toLocaleString()}</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded">
                    <h3 className="font-semibold text-gray-700 text-sm">Per Year</h3>
                    <p className="text-2xl font-bold text-purple-600">₹45,000</p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-4 py-3 text-left text-gray-700">Year</th>
                        <th className="px-4 py-3 text-right text-gray-700">Tuition Fee</th>
                        <th className="px-4 py-3 text-right text-gray-700">Admission Fee</th>
                        <th className="px-4 py-3 text-right text-gray-700">Exam Fee</th>
                        <th className="px-4 py-3 text-right text-gray-700">Affiliation Fee</th>
                        <th className="px-4 py-3 text-right text-gray-700">Misc Charges</th>
                        <th className="px-4 py-3 text-right text-gray-700">Total</th>
                        <th className="px-4 py-3 text-right text-gray-700">Paid</th>
                        <th className="px-4 py-3 text-right text-gray-700">Due</th>
                        <th className="px-4 py-3 text-center text-gray-700">Status</th>
                        <th className="px-4 py-3 text-center text-gray-700">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fees.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-3 text-gray-800">{item.year}</td>
                          <td className="px-4 py-3 text-right text-gray-600">₹{item.tuition.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-gray-600">{item.admission ? `₹${item.admission.toLocaleString()}` : '-'}</td>
                          <td className="px-4 py-3 text-right text-gray-600">₹{item.exam.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-gray-600">₹{item.affiliation.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-gray-600">₹{item.misc.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right font-semibold text-gray-800">₹{item.total.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-green-600">₹{item.paid.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right text-red-600">₹{item.due.toLocaleString()}</td>
                          <td className="px-4 py-3 text-center">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              item.status === 'Paid' ? 'bg-green-100 text-green-700' :
                              item.status === 'Partial' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center">
                            {item.status !== 'Paid' && <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">Pay Now</button>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-gray-100 font-semibold">
                      <tr>
                        <td colSpan="6" className="px-4 py-3 text-right">GRAND TOTAL</td>
                        <td className="px-4 py-3 text-right">₹{fees.reduce((sum, f) => sum + f.total, 0).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right text-green-600">₹{fees.reduce((sum, f) => sum + f.paid, 0).toLocaleString()}</td>
                        <td className="px-4 py-3 text-right text-red-600">₹{fees.reduce((sum, f) => sum + f.due, 0).toLocaleString()}</td>
                        <td></td>
                        <td></td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-500">
                  <p className="text-sm text-gray-700"><strong>Note:</strong> Fee structure for D.OPTO. Academic Year 2025-26. Annual fees: ₹45,000 per year</p>
                </div>
              </>
            )}

            {!isBscNursing && !isGnm && !isAnm && !isDopto && (
              <p className="text-gray-600">Fee structure not available for this course.</p>
            )}
          </div>
        )}

        {/* Notes & Assignments Section */}
        {activeTab === 'notes' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Notes & Assignments</h2>
            <div className="bg-blue-50 p-3 rounded mb-4">
              <p className="text-sm text-gray-700">Showing materials for: <span className="font-semibold">{student.courseName} - {student.year}</span></p>
            </div>
            
            {/* Filters */}
            <div className={`grid grid-cols-1 ${isBscNursing ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-4 mb-6 p-4 bg-gray-50 rounded`}>
              {isBscNursing && (
                <select value={filters.semester} onChange={(e) => setFilters({...filters, semester: e.target.value})} className="px-4 py-2 border rounded">
                  <option value="">All Semesters</option>
                  {semesters.map(sem => <option key={sem} value={sem}>{sem}</option>)}
                </select>
              )}
              <select value={filters.subject} onChange={(e) => setFilters({...filters, subject: e.target.value})} className="px-4 py-2 border rounded">
                <option value="">All Subjects</option>
                {subjects.map(sub => <option key={sub} value={sub}>{sub}</option>)}
              </select>
              <select value={filters.type} onChange={(e) => setFilters({...filters, type: e.target.value})} className="px-4 py-2 border rounded">
                <option value="">All Types</option>
                <option value="Notes">Notes</option>
                <option value="Assignment">Assignment</option>
              </select>
            </div>

            <div className="space-y-4">
              {filteredNotes.length === 0 ? (
                <p className="text-gray-600 text-center py-8">No materials available for your course yet.</p>
              ) : (
                filteredNotes.map((item) => (
                <div key={item._id} className="border rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{item.course} - {item.subject} - {item.semester} - {item.year}</p>
                      <div className="flex gap-4 text-sm text-gray-500">
                        <span className={`px-2 py-1 rounded ${item.type === 'Notes' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                          {item.type}
                        </span>
                        <span>📅 {new Date(item.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <a href={`${API_URL.replace('/api', '')}${item.file}`} download className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                      Download
                    </a>
                  </div>
                </div>
              ))
              )}
            </div>
          </div>
        )}

        {/* Schedule Section */}
        {activeTab === 'schedule' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">My Schedule</h2>
            <div className="space-y-3">
              {schedules.length > 0 ? (
                schedules.map((schedule) => (
                  <div key={schedule._id} className="border rounded-lg p-4 hover:shadow-md transition">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 mb-1">{schedule.title}</h3>
                        <p className="text-sm text-gray-600">Uploaded: {new Date(schedule.createdAt).toLocaleDateString()}</p>
                      </div>
                      <a href={`${API_URL.replace('/api', '')}${schedule.file}`} download className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                        Download
                      </a>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-600">No schedules available</p>
              )}
            </div>
          </div>
        )}

        {/* Syllabus Section */}
        {activeTab === 'syllabus' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Syllabus</h2>
            <div className="space-y-3">
              {syllabusList.length > 0 ? (
                syllabusList.map((syllabus) => (
                  <div key={syllabus._id} className="border rounded-lg p-4 hover:shadow-md transition">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 mb-1">{syllabus.course} - {syllabus.year}</h3>
                        <p className="text-sm text-gray-600">Uploaded: {new Date(syllabus.createdAt).toLocaleDateString()}</p>
                      </div>
                      <a href={`${API_URL.replace('/api', '')}${syllabus.file}`} download className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                        Download
                      </a>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-600">No syllabus available</p>
              )}
            </div>
          </div>
        )}

        {/* E-Library Section */}
        {activeTab === 'elibrary' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">E-Library</h2>
            <div className="text-center py-8">
              <i className="fas fa-book-reader text-6xl text-primary mb-4"></i>
              <p className="text-gray-600 mb-4">Access digital books and resources</p>
              <button onClick={() => navigate('/student/elibrary')} className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90">
                <i className="fas fa-arrow-right mr-2"></i>Go to E-Library
              </button>
            </div>
          </div>
        )}

        {/* Results Section */}
        {activeTab === 'results' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Examination Results</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-gray-700">Semester</th>
                    <th className="px-4 py-3 text-center text-gray-700">Year</th>
                    <th className="px-4 py-3 text-center text-gray-700">SGPA</th>
                    <th className="px-4 py-3 text-center text-gray-700">Percentage</th>
                    <th className="px-4 py-3 text-center text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((item, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-800">{item.semester}</td>
                      <td className="px-4 py-3 text-center text-gray-600">{item.year}</td>
                      <td className="px-4 py-3 text-center text-gray-600 font-semibold">{item.sgpa}</td>
                      <td className="px-4 py-3 text-center text-gray-600">{item.percentage}{item.percentage !== '-' && '%'}</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          item.status === 'Pass' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
