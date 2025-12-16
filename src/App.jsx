import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import Courses from './pages/academics/Courses'
import CourseDetail from './pages/academics/CourseDetail'
import UpcomingCourseDetail from './pages/academics/UpcomingCourseDetail'
import Facilities from './pages/academics/Facilities'
import Faculty from './pages/academics/Faculty'
import Result from './pages/academics/Result'
import Library from './pages/academics/Library'
import ELibrary from './pages/academics/ELibrary'
import Contact from './pages/Contact'
import Gallery from './pages/Gallery'
import News from './pages/News'
import Login from './pages/Login'
import Institute from './pages/about/Institute'
import Leadership from './pages/about/Leadership'
import Vision from './pages/about/Vision'
import Placement from './pages/academics/Placement'
import AntiRagging from './pages/about/AntiRagging'
import Admission from './pages/admission/Admission'
import Hostel from './pages/admission/Hostel'
import HostelFees from './pages/admission/HostelFees'
import Transportation from './pages/admission/Transportation'
import Sitemap from './pages/Sitemap'
import Appointment from './pages/Appointment'
import StudentDashboard from './pages/dashboards/StudentDashboard'
import FacultyDashboard from './pages/dashboards/FacultyDashboard'
import AdminDashboard from './pages/dashboards/AdminDashboard'
import HRDashboard from './pages/dashboards/HRDashboard'
import EnquiryManagerDashboard from './pages/dashboards/EnquiryManagerDashboard'

function App() {
  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="about/institute" element={<Institute />} />
          <Route path="about/leadership" element={<Leadership />} />
          <Route path="about/vision" element={<Vision />} />
          <Route path="courses" element={<Courses />} />
          <Route path="courses/:courseId" element={<CourseDetail />} />
          <Route path="upcoming-courses/:courseId" element={<UpcomingCourseDetail />} />
          <Route path="academics" element={<Courses />} />
          <Route path="academics/courses" element={<Courses />} />
          <Route path="academics/facilities" element={<Facilities />} />
          <Route path="academics/faculty" element={<Faculty />} />
          <Route path="academics/result" element={<Result />} />
          <Route path="academics/elibrary" element={<Library />} />
          <Route path="contact" element={<Contact />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="news" element={<News />} />
          <Route path="placement" element={<Placement />} />
          <Route path="anti-ragging" element={<AntiRagging />} />
          <Route path="admission" element={<Admission />} />
          <Route path="admission/apply" element={<Admission />} />
          <Route path="admission/hostel" element={<Hostel />} />
          <Route path="admission/hostel-fees" element={<HostelFees />} />
          <Route path="admission/transportation" element={<Transportation />} />
          <Route path="sitemap" element={<Sitemap />} />
          <Route path="appointment" element={<Appointment />} />
        </Route>
        <Route path="login" element={<Login />} />
        <Route path="student/dashboard" element={<StudentDashboard />} />
        <Route path="student/elibrary" element={<ELibrary />} />
        <Route path="faculty/dashboard" element={<FacultyDashboard />} />
        <Route path="faculty/elibrary" element={<ELibrary />} />
        <Route path="admin/dashboard" element={<AdminDashboard />} />
        <Route path="hr/dashboard" element={<HRDashboard />} />
        <Route path="hr/users" element={<HRDashboard />} />
        <Route path="hr/schedules" element={<HRDashboard />} />
        <Route path="hr/syllabus" element={<HRDashboard />} />
        <Route path="hr/fees" element={<HRDashboard />} />
        <Route path="hr/marquee" element={<HRDashboard />} />
        <Route path="hr/news" element={<HRDashboard />} />
        <Route path="hr/faculty" element={<HRDashboard />} />
        <Route path="hr/placement" element={<HRDashboard />} />
        <Route path="hr/contacts" element={<HRDashboard />} />
        <Route path="hr/enquiries" element={<HRDashboard />} />
        <Route path="hr/gallery" element={<HRDashboard />} />
        <Route path="hr/books" element={<HRDashboard />} />
        <Route path="enquiry-manager/dashboard" element={<EnquiryManagerDashboard />} />
      </Routes>
    </Router>
  )
}

export default App
