import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { API_URL } from '../../config';
import BooksManagement from './BooksManagement';
import UserManagement from './hr-components/UserManagement';
import EnquiryStats from './hr-components/EnquiryStats';
import ScheduleManagement from './hr-components/ScheduleManagement';
import SyllabusManagement from './hr-components/SyllabusManagement';
import ContactManagement from './hr-components/ContactManagement';
import FeeManagement from './hr-components/FeeManagement';
import MarqueeManagement from './hr-components/MarqueeManagement';
import NewsManagement from './hr-components/NewsManagement';
import FacultyProfileManagement from './hr-components/FacultyProfileManagement';
import PlacementManagement from './hr-components/PlacementManagement';
import GalleryManagement from './hr-components/GalleryManagement';
import { useHRData } from './hr-components/useHRData';

export default function HRDashboard() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ users: 0, schedules: 0, news: 0, contacts: 0 });
  const location = useLocation();
  const pathParts = location.pathname.split('/');
  const activeTab = pathParts[pathParts.length - 1] || 'dashboard';
  const navigate = useNavigate();
  
  const {
    userList,
    schedules,
    facultyList,
    syllabusList,
    contacts,
    enquiryList,
    feeStructures,
    marquees,
    newsList,
    facultyList2,
    placementList,
    galleryList,
    fetchUserList,
    fetchSchedules,
    fetchSyllabus,
    fetchContacts,
    fetchFeeStructures,
    fetchMarquees,
    fetchNews,
    fetchFacultyProfiles,
    fetchPlacements,
    fetchGalleries
  } = useHRData();

  useEffect(() => {
    const userData = localStorage.getItem('user_hr');
    if (!userData) {
      navigate('/login');
      return;
    }
    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'hr') {
      navigate('/login');
      return;
    }
    setUser(parsedUser);
    if (activeTab === 'dashboard') fetchStats();
  }, [navigate, activeTab]);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token_hr');
      const [users, schedules, news, contacts] = await Promise.all([
        fetch(`${API_URL}/users`, { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json()),
        fetch(`${API_URL}/schedules`, { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json()),
        fetch(`${API_URL}/news/all`, { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json()),
        fetch(`${API_URL}/contact`, { headers: { Authorization: `Bearer ${token}` } }).then(r => r.json())
      ]);
      setStats({ users: users.length, schedules: schedules.length, news: news.length, contacts: contacts.length });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token_hr');
    localStorage.removeItem('user_hr');
    navigate('/login');
  };

  const menuItems = [
    { title: 'User Management', icon: 'fa-users', path: '/hr/users', color: 'from-blue-500 to-blue-600', count: stats.users },
    { title: 'Schedule Management', icon: 'fa-calendar', path: '/hr/schedules', color: 'from-green-500 to-green-600', count: stats.schedules },
    { title: 'Syllabus Management', icon: 'fa-book', path: '/hr/syllabus', color: 'from-purple-500 to-purple-600' },
    { title: 'Fee Structure', icon: 'fa-money-bill', path: '/hr/fees', color: 'from-yellow-500 to-yellow-600' },
    { title: 'Marquee', icon: 'fa-bullhorn', path: '/hr/marquee', color: 'from-red-500 to-red-600' },
    { title: 'News & Events', icon: 'fa-newspaper', path: '/hr/news', color: 'from-indigo-500 to-indigo-600', count: stats.news },
    { title: 'Faculty Profiles', icon: 'fa-chalkboard-teacher', path: '/hr/faculty', color: 'from-teal-500 to-teal-600' },
    { title: 'Placements', icon: 'fa-briefcase', path: '/hr/placement', color: 'from-pink-500 to-pink-600' },
    { title: 'Gallery', icon: 'fa-images', path: '/hr/gallery', color: 'from-purple-500 to-purple-600' },
    { title: 'E-Library Management', icon: 'fa-book-reader', path: '/hr/books', color: 'from-emerald-500 to-emerald-600' },
    { title: 'Admission Enquiries', icon: 'fa-user-graduate', path: '/hr/enquiries', color: 'from-cyan-500 to-cyan-600' },
    { title: 'Contact Messages', icon: 'fa-envelope', path: '/hr/contacts', color: 'from-orange-500 to-orange-600', count: stats.contacts }
  ];

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            {activeTab !== 'dashboard' && (
              <button onClick={() => navigate('/hr/dashboard')} className="text-gray-600 hover:text-primary">
                <i className="fas fa-arrow-left text-xl"></i>
              </button>
            )}
            <img src="/images/logo.png" alt="Logo" className="w-12 h-12" />
            <div>
              <h1 className="text-2xl font-bold text-primary">HR Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome, {user.username}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="btn btn-primary">
            <i className="fas fa-sign-out-alt mr-2"></i>Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'dashboard' ? (
          <>
            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Dashboard Overview</h2>
              <p className="text-gray-600">Manage all aspects of the institution from here</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuItems.map((item, i) => (
                <div
                  key={i}
                  onClick={() => navigate(item.path)}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 overflow-hidden group"
                >
                  <div className={`h-2 bg-gradient-to-r ${item.color}`}></div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <i className={`fas ${item.icon} text-white text-2xl`}></i>
                      </div>
                      {item.count !== undefined && (
                        <span className="text-3xl font-bold text-gray-300">{item.count}</span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm flex items-center">
                      Manage {item.title.toLowerCase()}
                      <i className="fas fa-arrow-right ml-2 group-hover:translate-x-2 transition-transform"></i>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {activeTab === 'users' && <UserManagement userList={userList} fetchUserList={fetchUserList} />}
            {activeTab === 'schedules' && <ScheduleManagement schedules={schedules} facultyList={facultyList} fetchSchedules={fetchSchedules} />}
            {activeTab === 'syllabus' && <SyllabusManagement syllabusList={syllabusList} fetchSyllabus={fetchSyllabus} />}
            {activeTab === 'fees' && <FeeManagement feeStructures={feeStructures} fetchFeeStructures={fetchFeeStructures} />}
            {activeTab === 'marquee' && <MarqueeManagement marquees={marquees} fetchMarquees={fetchMarquees} />}
            {activeTab === 'news' && <NewsManagement newsList={newsList} fetchNews={fetchNews} />}
            {activeTab === 'faculty' && <FacultyProfileManagement facultyList2={facultyList2} fetchFacultyProfiles={fetchFacultyProfiles} />}
            {activeTab === 'placement' && <PlacementManagement placementList={placementList} fetchPlacements={fetchPlacements} />}
            {activeTab === 'contacts' && <ContactManagement contacts={contacts} fetchContacts={fetchContacts} />}
            {activeTab === 'enquiries' && <EnquiryStats enquiryList={enquiryList} />}
            {activeTab === 'gallery' && <GalleryManagement galleryList={galleryList} fetchGalleries={fetchGalleries} />}
            {activeTab === 'books' && <BooksManagement />}
          </>
        )}
      </div>
    </div>
  );
}
