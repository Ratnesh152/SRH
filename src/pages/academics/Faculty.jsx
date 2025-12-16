import { useState, useEffect } from 'react'
import { API_URL } from '../../config'

export default function Faculty() {
  const [visibleSection, setVisibleSection] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3 }
    )

    document.querySelectorAll('[id^="section-"]').forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const [keyFaculty, setKeyFaculty] = useState([])
  const [externalFaculty, setExternalFaculty] = useState([])
  const [nonTeachingStaff, setNonTeachingStaff] = useState([])

  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        const res = await fetch(`${API_URL}/faculty-profile`)
        if (res.ok) {
          const data = await res.json()
          setKeyFaculty(data.filter(f => f.category === 'key'))
          setExternalFaculty(data.filter(f => f.category === 'external'))
          setNonTeachingStaff(data.filter(f => f.category === 'non-teaching'))
        }
      } catch (error) {
        console.error('Error fetching faculty:', error)
      }
    }
    fetchFaculty()
  }, [])

  const oldKeyFaculty = [
    { name: 'Mr. Rameshwar', designation: 'Associate Professor', qualification: 'M.Sc (Pediatric)', image: '/images/faculty/rameshwar.jpg' },
    { name: 'Mrs. Suman', designation: 'Associate Professor', qualification: 'M.Sc (Community)', image: '/images/faculty/suman.jpg' },
    { name: 'Mrs. Poonam Gupta', designation: 'Assistant Professor', qualification: 'M.Sc (Med)', image: '/images/faculty/poonam.jpg' },
    { name: 'Mrs. Pragya Shrivastava', designation: 'Assistant Professor', qualification: 'M.Sc (Med)', image: '/images/faculty/pragya-shrivastava.jpg' },
    { name: 'Mr. Manaveer Farooda', designation: 'Assistant Professor', qualification: 'M.Sc (CHN)', image: '/images/faculty/manaveer-farooda.jpg' },
    { name: 'Mr. Atul Kant Tiwari', designation: 'Assistant Professor', qualification: 'M.Sc (Pediatric)', image: '/images/faculty/atul-kant-tiwari.jpg' },
    { name: 'Mrs. Kaushilya Verma', designation: 'Assistant Professor', qualification: 'M.Sc (Med)', image: '/images/faculty/kaushilya-verma.jpg' },
    { name: 'Ms. Pragya Shrivastava', designation: 'Senior Nursing Tutor', qualification: '' },
    { name: 'Mrs. Prachi Singh', designation: 'Senior Nursing Tutor', qualification: 'B.Sc Nursing' },
    { name: 'Dr Pooja Sharma', designation: 'External Faculty', qualification: 'BHMS' },
    { name: 'Mr. Vijay Pundir', designation: 'Senior Nursing Tutor', qualification: '' },
    { name: 'Mr. Munindra Tyagi', designation: 'Senior Nursing Tutor', qualification: '' },
    { name: 'Ms. Jyoti Tyagi', designation: 'Senior Nursing Tutor', qualification: '' },
    { name: 'Mr. Bablu Kumar', designation: 'Senior Nursing Tutor', qualification: '' },
    { name: 'Mr. Umesh Kumar', designation: 'Senior Nursing Tutor', qualification: '' },
    { name: 'Ms. Savita Arya', designation: 'Senior Nursing Tutor', qualification: '' },
    { name: 'Mr. Manish Kumar Tripathi', designation: 'Senior Optometry Lecturer', qualification: '' },
    { name: 'Mr. Aadil Khan', designation: 'Senior Nursing Tutor', qualification: '' },
    { name: 'Mr. Krishn Chandra Prajapati', designation: 'Senior Nursing Tutor', qualification: '' },
    { name: 'Ms. Aditee Chaudhary', designation: 'Senior Nursing Tutor', qualification: '' },
    { name: 'Ms. Vandana Verma', designation: 'Senior Nursing Tutor', qualification: '' },
    { name: 'Mr. Anuj Kumar Singh', designation: 'Senior Nursing Tutor', qualification: '' },
    { name: 'Ms. Priya Kushwaha', designation: 'Senior Nursing Tutor', qualification: '' },
    { name: 'Ms. Shivani Singh', designation: 'Senior Nursing Tutor', qualification: '' },
    { name: 'Ms. Savita Maurya', designation: 'Senior Nursing Tutor', qualification: '' },
    { name: 'Mr. Aditya Upadhyay', designation: 'Nursing Tutor', qualification: '' },
    { name: 'Ms. Soniya Pandey', designation: 'Nursing Tutor', qualification: '' },
    { name: 'Ms. Sanjana', designation: 'Nursing Tutor', qualification: '' },
    { name: 'Ms. Jaya', designation: 'Nursing Tutor', qualification: '' },
    { name: 'Ms. Archana Prajapati', designation: 'Nursing Tutor', qualification: '' },
    { name: 'Ms. Sonal Pandey', designation: 'Nursing Tutor', qualification: '' },
    { name: 'Ms. Pooja Verma', designation: 'Nursing Tutor', qualification: '' },
    { name: 'Ms. Priyanka Verma', designation: 'Nursing Tutor', qualification: '' },
    { name: 'Ms. Sikha Upadhyay', designation: 'Nursing Tutor', qualification: '' },
    { name: 'Mrs. Archana', designation: 'Nursing Tutor', qualification: '' },
    { name: 'Ms. Femina Khan', designation: 'Optometry Lecturer', qualification: '' },
  ]

  const oldExternalFaculty = [
    { name: 'Dr. Vivek Gaurav Sachan', designation: 'External Faculty', qualification: 'MBBS MD', image: '/images/faculty/vivek-gaurav-sachan.jpg' },
    { name: 'Dr. Mahboob Alam', designation: 'External Faculty', qualification: 'MBBS MS', image: '/images/faculty/mahboob-alam.jpg' },
    { name: 'Dr. Ajay Maurya', designation: 'External Faculty', qualification: 'MBBS M.S.', image: '/images/faculty/ajay-maurya.jpg' },
    { name: 'Dr. Abhinav Kumar Rai', designation: 'External Faculty', qualification: 'MBBS', image: '/images/faculty/abhinav-kumar-rai.jpg' },
    { name: 'Dr. Athiya Khan', designation: 'External Faculty', qualification: 'BHMS Doctor', image: '/images/faculty/athiya-khan.jpg' },
    { name: 'Mrs. Jagat Ram Chaudhary', designation: 'External Faculty', qualification: 'BCA', image: '/images/faculty/jagat-ram-chaudhary.jpg' }
  ]

  const oldNonTeachingStaff = [
    { name: 'Er. Aditya Chaudhary', designation: 'Chief Accountant', qualification: 'B.Tech', image: '/images/staff/aditya-chaudhary.jpg' },
    { name: 'Mr. B. A. Chaturvedi', designation: 'Chief Supervisor', qualification: 'Graduate', image: '/images/staff/ba-chaturvedi.jpg' },
    { name: 'Mr. Nitish Kumar', designation: 'Administrative Officer', qualification: 'Graduate', image: '/images/staff/nitish-kumar.jpg' },
    { name: 'Ms. Shashi Lata', designation: 'Chief Warden', qualification: 'Graduate', image: '/images/staff/shashi-lata.jpg' },
    { name: 'Ms. Maneeta Kumari', designation: 'Librarian cum Clerk', qualification: 'Graduate', image: '/images/staff/maneeta-kumari.jpg' },
    { name: 'Ms. Ankita', designation: 'Deputy Warden cum Assistant Librarian', qualification: 'Graduate', image: '/images/staff/ankita.jpg' },
    { name: 'Mrs. Sapna', designation: 'Accountant cum Clerk', qualification: 'Graduate', image: '/images/staff/sapna.jpg' },
    { name: 'Ms. Anshika Mishra', designation: 'Accountant cum Clerk', qualification: 'Graduate', image: '/images/staff/anshika-mishra.jpg' },
    { name: 'Mrs. Kajal', designation: 'Accountant cum Clerk', qualification: 'Graduate', image: '/images/staff/kajal.jpg' },
    { name: 'Mr. Sunil Kumar Sah', designation: 'Transport Incharge', qualification: '' },
    { name: 'Mr. Ram Sumer Chaudhary', designation: 'Supervisor', qualification: '' },
    { name: 'Mr. Harish Chandra Chaudhary', designation: 'Electrician with Team', qualification: '' },
    { name: 'Mr. Mahendra Kumar Vishwakarma', designation: 'Multi-Tasking Staff', qualification: '' },
    { name: 'Mr. Netra Pal', designation: 'Mess Incharge with Team', qualification: '' },
    { name: 'Mr. Budhiram Prajapati ', designation: 'Carpenter with Team', qualification: '' },
    { name: 'Mr. Mithlesh Yadav', designation: 'Plumber with Team', qualification: '' },
    { name: 'Mr. Kailash Singh', designation: 'Security Guard', qualification: '' },
    { name: 'Mr. Muniram', designation: 'Security Guard', qualification: '' },
    { name: 'Mrs. Urmila', designation: 'Aahya', qualification: '' },
    { name: 'Mrs. Kusum', designation: 'Aahya', qualification: '' },
    { name: 'Mrs. Poonam', designation: 'Aahya', qualification: '' },
    { name: 'Mrs. Sudha', designation: 'Aahya', qualification: '' },
    { name: 'Mrs. Anita Devi', designation: 'Aahya', qualification: '' },

  ]

  const FacultyCard = ({ faculty, index, sectionId }) => (
    <div 
      className={`faculty-card transform transition-all duration-700 translate-y-0 opacity-100 ${
        visibleSection === sectionId ? 'animate-in' : ''
      }`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <div className="relative bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 group perspective-card">
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shimmer" style={{background: `linear-gradient(135deg, var(--primary-color)15, var(--secondary-color)15)`}}></div>
        <div className="h-36 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center relative overflow-hidden card-image-container">
          {faculty.image ? (
            <img 
              src={`${API_URL.replace('/api', '')}${faculty.image}`}
              alt={faculty.name}
              className="w-full h-full object-cover group-hover:scale-125 group-hover:rotate-2 transition-all duration-700 ease-out"
              onError={(e) => {
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'flex'
              }}
            />
          ) : null}
          <div className={`absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center ${faculty.image ? 'hidden' : ''}`}>
            <i className="fas fa-user-graduate text-3xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500" style={{color: 'var(--primary-color)'}}></i>
          </div>
        </div>
        <div className="p-3 relative z-10">
          <h3 className="font-bold text-sm text-gray-800 mb-1 group-hover:text-blue-600 transition-all duration-300 group-hover:translate-x-1">{faculty.name}</h3>
          <p className="font-medium text-xs mb-1" style={{color: 'var(--primary-color)'}}>{faculty.designation}</p>
          <p className="text-gray-500 text-xs">{faculty.qualification}</p>
        </div>
      </div>
    </div>
  )

  const SectionHeader = ({ title, icon }) => (
    <div className="relative mb-8 md:mb-12">
      <div className="flex items-center justify-center mb-6 md:mb-8">
        <div className="flex-1 h-px" style={{background: `linear-gradient(to right, transparent, var(--primary-color))`}}></div>
        <div className="mx-2 md:mx-6 bg-white px-3 md:px-6 py-2 md:py-3 rounded-full shadow-lg border-2" style={{borderColor: 'var(--primary-color)'}}>
          <div className="flex items-center space-x-1 md:space-x-3">
            <i className={`${icon} text-lg md:text-2xl`} style={{color: 'var(--primary-color)'}}></i>
            <h2 className="text-sm md:text-2xl font-bold uppercase tracking-wide" style={{color: 'var(--primary-color)'}}>{title}</h2>
            <i className={`${icon} text-lg md:text-2xl`} style={{color: 'var(--primary-color)'}}></i>
          </div>
        </div>
        <div className="flex-1 h-px" style={{background: `linear-gradient(to left, transparent, var(--primary-color))`}}></div>
      </div>
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="geometric-pattern opacity-20"></div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 opacity-20 rounded-full animate-pulse" style={{backgroundColor: 'var(--primary-color)'}}></div>
        <div className="absolute -top-40 -left-40 w-80 h-80 opacity-20 rounded-full animate-pulse" style={{backgroundColor: 'var(--primary-color)'}}></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 opacity-20 rounded-full animate-pulse" style={{backgroundColor: 'var(--secondary-color)', animationDelay: '1s'}}></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 opacity-20 rounded-full animate-pulse" style={{backgroundColor: 'var(--secondary-color)', animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-10 animate-spin" style={{background: `linear-gradient(to right, var(--primary-color), var(--secondary-color))`, animationDuration: '20s'}}></div>
      </div>

      <div className="relative z-10 py-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Main Header */}
          <div className="text-center mb-16 relative">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-10 animate-spin" style={{background: `linear-gradient(to right, var(--primary-color), var(--secondary-color))`, animationDuration: '10s'}}></div>
            <h1 className="text-5xl font-bold mb-4 py-2" style={{background: `linear-gradient(135deg, var(--primary-color), var(--secondary-color))`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'}}>
              Our Faculty
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experienced and dedicated professionals committed to excellence in nursing education
            </p>
          </div>

          {/* Key Faculty Members */}
          <section id="section-key" className="mb-20">
            <SectionHeader title="Key Faculty Members" icon="fas fa-star" />
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {keyFaculty.map((faculty, index) => (
                <FacultyCard key={index} faculty={faculty} index={index} sectionId="section-key" />
              ))}
            </div>
          </section>

          {/* External Faculty Members */}
          <section id="section-external" className="mb-20">
            <SectionHeader title="External Faculty Members" icon="fas fa-user-md" />
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {externalFaculty.map((faculty, index) => (
                <FacultyCard key={index} faculty={faculty} index={index} sectionId="section-external" />
              ))}
            </div>
          </section>

          {/* Non-Teaching Staff */}
          <section id="section-staff" className="mb-20">
            <SectionHeader title="Non-Teaching Faculty Members" icon="fas fa-users-cog" />
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {nonTeachingStaff.map((faculty, index) => (
                <FacultyCard key={index} faculty={faculty} index={index} sectionId="section-staff" />
              ))}
            </div>
          </section>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
          .faculty-card {
            opacity: 1 !important;
            transform: translateY(0) !important;
          }
          
          .faculty-card.animate-in {
            animation: fadeInUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          }
          
          .perspective-card {
            transform-style: preserve-3d;
            transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
          }
          
          .perspective-card:hover {
            transform: translateY(-12px) rotateX(5deg) rotateY(-5deg);
          }
          
          .card-image-container {
            position: relative;
            overflow: hidden;
          }
          
          .card-image-container::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(45deg, transparent, rgba(255,255,255,0.3), transparent);
            transform: translateX(-100%);
            transition: transform 0.6s;
          }
          
          .perspective-card:hover .card-image-container::before {
            transform: translateX(100%);
          }
          
          .shimmer {
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            background-size: 200% 100%;
            animation: shimmer 2s infinite;
          }
          
          .geometric-pattern {
            background-image: 
              radial-gradient(circle at 25% 25%, #3b82f6 2px, transparent 2px),
              radial-gradient(circle at 75% 75%, #8b5cf6 2px, transparent 2px);
            background-size: 30px 30px;
            background-position: 0 0, 15px 15px;
          }
          
          .faculty-card:hover .geometric-pattern {
            animation: slide 2s linear infinite;
          }
          
          @keyframes fadeInUp {
            0% {
              opacity: 0;
              transform: translateY(50px) scale(0.9);
            }
            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
          
          @keyframes shimmer {
            0% { background-position: -200% 0; }
            100% { background-position: 200% 0; }
          }
          
          @keyframes slide {
            0% { background-position: 0 0, 15px 15px; }
            100% { background-position: 30px 30px, 45px 45px; }
          }
        `
      }} />
    </div>
  )
}
