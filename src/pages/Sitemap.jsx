import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import lineCountData from '../lineCount.json'

export default function Sitemap() {
  const [lineCount, setLineCount] = useState(lineCountData.lines)
  const siteStructure = [
    {
      title: 'Main Pages',
      links: [
        { label: 'Home', path: '/' },
        { label: 'Contact', path: '/contact' },
        { label: 'Gallery', path: '/gallery' },
        { label: 'News', path: '/news' },
        { label: 'Appointment', path: '/appointment' },
        { label: 'Login', path: '/login' },
        { label: 'Sitemap', path: '/sitemap' },
      ]
    },
    {
      title: 'About',
      links: [
        { label: 'About Us', path: '/about' },
        { label: 'Institute', path: '/about/institute' },
        { label: 'Leadership', path: '/about/leadership' },
        { label: 'Vision & Mission', path: '/about/vision' },
        { label: 'Anti-Ragging', path: '/anti-ragging' },
      ]
    },
    {
      title: 'Academics',
      links: [
        { label: 'Courses', path: '/courses' },
        { label: 'Facilities', path: '/academics/facilities' },
        { label: 'Faculty', path: '/academics/faculty' },
        { label: 'Results', path: '/academics/result' },
        { label: 'E-Library', path: '/academics/elibrary' },
        { label: 'Placement Cell', path: '/placement' },
      ]
    },
    {
      title: 'Admission',
      links: [
        { label: 'Admission Enquiry', path: '/admission' },
        { label: 'Apply Now', path: '/admission/apply' },
        { label: 'Hostel Facilities', path: '/admission/hostel' },
        { label: 'Hostel Fees', path: '/admission/hostel-fees' },
        { label: 'Transportation', path: '/admission/transportation' },
      ]
    },
    {
      title: 'Dashboards',
      links: [
        { label: 'Student Dashboard', path: '/student/dashboard' },
        { label: 'Faculty Dashboard', path: '/faculty/dashboard' },
        { label: 'Admin Dashboard', path: '/admin/dashboard' },
        { label: 'HR Dashboard', path: '/hr/dashboard' },
        { label: 'Enquiry Manager Dashboard', path: '/enquiry-manager/dashboard' },
      ]
    },
    {
      title: 'HR Management',
      links: [
        { label: 'User Management', path: '/hr/users' },
        { label: 'Schedules', path: '/hr/schedules' },
        { label: 'Syllabus', path: '/hr/syllabus' },
        { label: 'Fees Management', path: '/hr/fees' },
        { label: 'Marquee', path: '/hr/marquee' },
        { label: 'News Management', path: '/hr/news' },
        { label: 'Faculty Management', path: '/hr/faculty' },
        { label: 'Placements', path: '/hr/placements' },
        { label: 'Contacts', path: '/hr/contacts' },
        { label: 'Enquiries', path: '/hr/dashboard/enquiries' },
        { label: 'Gallery Management', path: '/hr/dashboard/gallery' },
      ]
    },
    {
      title: 'Policies & Documents',
      links: [
        { label: 'Academic Policy', path: '/documents/academic-policy.html', external: true },
        { label: 'Privacy Policy', path: '/documents/privacy-policy.html', external: true },
        { label: 'Anti-Ragging Policy', path: '/documents/anti-ragging-policy.html', external: true },
        { label: 'Hostel Rules', path: '/documents/hostel-rules.html', external: true },
        { label: 'Hostel Admission Policy', path: '/documents/hostel-admission-policy.html', external: true },
        { label: 'Sexual Harassment Policy', path: '/documents/sexual-harassment-policy.html', external: true },
        { label: 'Student Grievance Policy', path: '/documents/student-grievance-policy.html', external: true },
        { label: 'Prospectus (PDF)', path: '/documents/Prospectus.pdf', external: true },
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Sitemap</h1>
          <p className="text-gray-600">Complete navigation structure of S.R. Hospital & Medical Institute website</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {siteStructure.map((section, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 pb-2 border-b-2 border-blue-600">
                {section.title}
              </h2>
              <ul className="space-y-2">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    {link.external ? (
                      <a
                        href={link.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-2"
                      >
                        {link.label}
                        <i className="fas fa-external-link-alt text-xs"></i>
                      </a>
                    ) : (
                      <Link
                        to={link.path}
                        className="text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Project Blueprint */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-blue-600">📋 Project Blueprint</h2>
          
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">🏗️ Architecture</h3>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-gray-700"><strong>Type:</strong> Vite + React SPA</p>
              <p className="text-gray-700"><strong>Framework:</strong> React 18 with React Router 6</p>
              <p className="text-gray-700"><strong>Styling:</strong> Tailwind CSS 4</p>
              <p className="text-gray-700"><strong>Build Tool:</strong> Vite 5</p>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">📁 Directory Structure</h3>
            <div className="bg-gray-50 p-4 rounded-lg font-mono text-sm overflow-x-auto">
              <pre className="text-gray-700">{`Aditya Hospital/
├── backend/
│   ├── config/             (Database configuration)
│   ├── controllers/        (Auth, Fee, Password, User)
│   ├── middleware/         (Authentication)
│   ├── models/             (16 MongoDB models)
│   ├── routes/             (15 API routes)
│   ├── uploads/            (Materials, Schedules, Syllabus, Images)
│   └── server.js
├── public/
│   ├── documents/          (7 HTML policies + 1 PDF)
│   └── images/
│       ├── about/          (institute, leadership, mission, noragging)
│       ├── academics/      (facilities, faculty, library, placement)
│       ├── admission/      (hostel, transport)
│       ├── gallery/        (9 event categories)
│       └── home/           (header, doctors, certifications, facilities)
├── src/
│   ├── components/         (Header, Footer, Layout, ScrollToTop)
│   ├── context/            (ThemeContext)
│   ├── hooks/
│   ├── pages/
│   │   ├── about/          (AntiRagging, Institute, Leadership, Vision)
│   │   ├── academics/      (Courses, CourseDetail, Facilities, Faculty, Library, Placement, Result, UpcomingCourseDetail)
│   │   ├── admission/      (Admission, Hostel, HostelFees, Transportation)
│   │   ├── dashboards/     (Admin, Student, Faculty, HR, EnquiryManager)
│   │   └── root pages      (Home, About, Contact, Gallery, News, Login, Appointment, Sitemap)
│   ├── App.jsx
│   ├── config.js
│   ├── index.css
│   └── main.jsx
└── Config files            (vite, tailwind, package.json)`}</pre>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">🎯 Pages (40+ total)</h3>
              <ul className="space-y-1 text-gray-700">
                <li>• Main: 7 pages (Home, Contact, Gallery, News, Appointment, Login, Sitemap)</li>
                <li>• About: 5 pages (About, Institute, Leadership, Vision, Anti-Ragging)</li>
                <li>• Academics: 8 pages (Courses, CourseDetail, Facilities, Faculty, Library, Placement, Result, UpcomingCourseDetail)</li>
                <li>• Admission: 4 pages (Admission, Hostel, HostelFees, Transportation)</li>
                <li>• Dashboards: 5 pages (Student, Faculty, Admin, HR, EnquiryManager)</li>
                <li>• HR Management: 11 pages (Users, Schedules, Syllabus, Fees, Marquee, News, Faculty, Placements, Contacts, Enquiries, Gallery)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">📊 Backend & Assets</h3>
              <ul className="space-y-1 text-gray-700">
                <li>• 16 MongoDB models (Student, Faculty, Attendance, Fees, etc.)</li>
                <li>• 15 API routes (Auth, Users, Fees, Gallery, etc.)</li>
                <li>• 9 gallery categories with images</li>
                <li>• 8 policy documents (7 HTML + 1 PDF)</li>
                <li>• File uploads (Materials, Schedules, Syllabus)</li>
              </ul>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">⚙️ Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {['React 18.3.1', 'React Router 6.22.0', 'Tailwind CSS 4.1.17', 'Vite 5.2.0', 'Node.js + Express', 'MongoDB', 'JWT Auth', 'Multer', 'Custom Theming', 'Responsive Design'].map((tech, i) => (
                <span key={i} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">{tech}</span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">📊 Code Statistics</h3>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-gray-700 text-lg"><strong>Total Lines of Code:</strong> <span className="text-green-700 font-bold">{lineCount.toLocaleString()}</span></p>
              <p className="text-gray-600 text-sm mt-1">Includes .js, .jsx, .css, .html files</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
