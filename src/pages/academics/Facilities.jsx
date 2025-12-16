import { useState } from 'react';

export default function Facilities() {
  const [selectedLab, setSelectedLab] = useState(null);

  const laboratories = [
    {
      name: 'Nursing Foundation Lab',
      icon: 'fa-user-nurse',
      description: 'The Nursing Foundation Lab provides hands-on training in basic nursing skills, patient care techniques, and clinical procedures. Students practice vital signs monitoring, bed-making, patient positioning, and infection control measures.',
      images: ['/images/facilities/nursing-foundation-1.jpg', '/images/facilities/nursing-foundation-2.jpg', '/images/facilities/nursing-foundation-3.jpg', '/images/facilities/nursing-foundation-4.jpg']
    },
    {
      name: 'Advance Skill Lab',
      icon: 'fa-stethoscope',
      description: 'Equipped with advanced medical equipment and simulation tools, this lab trains students in complex clinical procedures, emergency care, and advanced life support techniques.',
      images: ['/images/facilities/advance-skill-1.jpg', '/images/facilities/advance-skill-2.jpg', '/images/facilities/advance-skill-3.jpg', '/images/facilities/advance-skill-4.jpg']
    },
    {
      name: 'Pre-Clinical Science Lab',
      icon: 'fa-microscope',
      description: 'This laboratory focuses on anatomy, physiology, and biochemistry. Students learn about human body systems, conduct experiments, and develop understanding of medical sciences.',
      images: ['/images/facilities/pre-clinical-1.jpg', '/images/facilities/pre-clinical-2.jpg', '/images/facilities/pre-clinical-3.jpg', '/images/facilities/pre-clinical-4.jpg']
    },
    {
      name: 'Optometry Lab',
      icon: 'fa-eye',
      description: 'Specialized lab for optometry students with equipment for vision testing, eye examination, contact lens fitting, and optical dispensing practice.',
      images: ['/images/facilities/optometry-1.jpg', '/images/facilities/optometry-2.jpg', '/images/facilities/optometry-3.jpg', '/images/facilities/optometry-4.jpg']
    },
    {
      name: 'Community Health Nursing Lab',
      icon: 'fa-users',
      description: 'Focuses on community health assessment, health education, and preventive care. Students learn about public health programs, immunization, and community outreach.',
      images: ['/images/facilities/community-health-1.jpg', '/images/facilities/community-health-2.jpg', '/images/facilities/community-health-3.jpg', '/images/facilities/community-health-4.jpg']
    },
    {
      name: 'Obstetrics & Gynecology Lab',
      icon: 'fa-baby',
      description: 'Provides training in maternal and newborn care, delivery procedures, prenatal and postnatal care, and gynecological nursing practices.',
      images: ['/images/facilities/obs-gyn-1.jpg', '/images/facilities/obs-gyn-2.jpg', '/images/facilities/obs-gyn-3.jpg', '/images/facilities/obs-gyn-4.jpg']
    },
    {
      name: 'Pediatrics Lab',
      icon: 'fa-child',
      description: 'Dedicated to child healthcare training including pediatric assessment, immunization, growth monitoring, and management of common childhood illnesses.',
      images: ['/images/facilities/pediatrics-1.jpg', '/images/facilities/pediatrics-2.jpg', '/images/facilities/pediatrics-3.jpg', '/images/facilities/pediatrics-4.jpg']
    },
    {
      name: 'Computer & AV Aids Lab',
      icon: 'fa-laptop',
      description: 'Modern computer lab with audio-visual equipment for digital learning, research, presentations, and developing IT skills essential for modern healthcare.',
      images: ['/images/facilities/computer-lab-1.jpg', '/images/facilities/computer-lab-2.jpg', '/images/facilities/computer-lab-3.jpg', '/images/facilities/computer-lab-4.jpg']
    },
    {
      name: 'Nutrition Lab',
      icon: 'fa-apple-alt',
      description: 'Students learn about therapeutic nutrition, diet planning, food preparation, and nutritional assessment for various health conditions and patient populations.',
      images: ['/images/facilities/nutrition-1.jpg', '/images/facilities/nutrition-2.jpg', '/images/facilities/nutrition-3.jpg', '/images/facilities/nutrition-4.jpg']
    }
  ];

  const hospitalDepts = [
    { name: 'Paediatrics', icon: 'fa-baby-carriage', color: 'text-blue-600' },
    { name: 'Skin and Dermatology', icon: 'fa-hand-sparkles', color: 'text-green-600' },
    { name: 'Pathology & Diagnostic Services', icon: 'fa-vial', color: 'text-purple-600' }
  ];

  return (
    <div className="py-8 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="relative mb-8 md:mb-12 bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-6 md:p-12 shadow-2xl overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full -ml-24 -mb-24"></div>
          </div>
          <div className="relative z-10 text-center">
            <div className="inline-block mb-4">
              <div className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-sm rounded-full mb-4 mx-auto">
                <i className="fas fa-building text-white text-2xl md:text-4xl"></i>
              </div>
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 md:mb-6">FACILITIES AND INFRASTRUCTURE</h2>
            <p className="text-sm md:text-lg text-white/90 max-w-4xl mx-auto leading-relaxed">At S.R. Hospital & Medical Institute, our state-of-the-art infrastructure plays a vital role in delivering quality education and holistic healthcare training. Our facilities are designed to support students' academic, clinical, and personal growth in a safe and enriching environment.</p>
          </div>
        </div>

        {/* Campus and Hospital Facilities */}
        <div className="mb-12 md:mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-6 md:mb-10 text-gray-800">CAMPUS AND HOSPITAL FACILITIES</h3>

          {/* Hospital Infrastructure */}
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-8 mb-6 md:mb-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <i className="fas fa-hospital text-primary text-lg md:text-2xl"></i>
              </div>
              <h4 className="text-lg md:text-2xl font-bold text-gray-800">Hospital Infrastructure</h4>
            </div>

            {/* Hospital Images */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-4 md:mb-6">
              <img src="/images/SR-HOSPITAL-1.png" alt="Hospital Building" className="w-full h-40 md:h-48 object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-300" />
              <img src="/images/SR-HOSPITAL-2.png" alt="Hospital Facility" className="w-full h-40 md:h-48 object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-300" />
              <img src="/images/IMG-20200727-WA0015.jpg" alt="Hospital Interior" className="w-full h-40 md:h-48 object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-300" />
            </div>

            <p className="text-sm md:text-base text-gray-700 mb-4 md:mb-6 leading-relaxed">Our 100-bed multi-specialty hospital provides hands-on training opportunities and real-time clinical exposure. The hospital features specialized departments, including:</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6">
              {hospitalDepts.map((dept, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-primary/5 p-4 md:p-6 rounded-lg border-l-4 border-primary hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <i className={`fas ${dept.icon} ${dept.color} text-2xl md:text-3xl mb-2 md:mb-3`}></i>
                  <h5 className="font-bold text-base md:text-lg text-gray-800">{dept.name}</h5>
                </div>
              ))}
            </div>
            <p className="text-sm md:text-base text-gray-600 mt-4 md:mt-6 italic">These departments not only serve the local community but also serve as a live learning environment for students under professional guidance.</p>
          </div>

          {/* Educational Facilities */}
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-8 mb-6 md:mb-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <i className="fas fa-graduation-cap text-primary text-lg md:text-2xl"></i>
              </div>
              <h4 className="text-lg md:text-2xl font-bold text-gray-800">Educational Facilities</h4>
            </div>

            {/* Educational Facility Images */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 mb-4 md:mb-6">
              <img src="/images/WhatsApp-Image-2020-07-17-at-22.41.11-1.jpeg-copy-1024x682.png" alt="Classroom" className="w-full h-32 md:h-40 object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-300" />
              <img src="/images/WhatsApp-Image-2020-07-17-at-22.41.13.jpeg-copy-1024x682.png" alt="Learning Environment" className="w-full h-32 md:h-40 object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-300" />
              <img src="/images/IMG-20200727-WA0017.jpg" alt="Educational Setup" className="w-full h-32 md:h-40 object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-300" />
              <img src="/images/IMG-20200727-WA0032.jpg" alt="Study Area" className="w-full h-32 md:h-40 object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-300" />
            </div>

            <p className="text-sm md:text-base text-gray-700 mb-4 md:mb-6">Established in July 2019, the College of Nursing is equipped with:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              {[
                { icon: 'fa-video', text: 'Modern multi-media projectors with white screens for audio-visual learning' },
                { icon: 'fa-video-camera', text: 'CCTV surveillance for safety and monitoring' },
                { icon: 'fa-chalkboard-teacher', text: 'Spacious and well-ventilated lecture halls' },
                { icon: 'fa-flask', text: 'Practical labs aligned with regulatory standards' }
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-2 md:gap-3 p-3 md:p-4 bg-gray-50 rounded-lg hover:bg-primary/5 transition-colors duration-300">
                  <i className={`fas ${item.icon} text-primary text-base md:text-xl mt-1 flex-shrink-0`}></i>
                  <p className="text-sm md:text-base text-gray-700">{item.text}</p>
                </div>
              ))}
            </div>
            <p className="text-sm md:text-base text-gray-600 mt-4 md:mt-6 italic">These facilities ensure a dynamic and secure academic experience for all learners.</p>
          </div>

          {/* Hostel Accommodation */}
          <div className="bg-gradient-to-br from-primary/5 to-white rounded-lg shadow-lg p-4 md:p-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <i className="fas fa-home text-primary text-lg md:text-2xl"></i>
              </div>
              <h4 className="text-lg md:text-2xl font-bold text-gray-800">Hostel Accommodation</h4>
            </div>

            {/* Hostel Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-4 md:mb-6">
              <img src="/images/IMG_20250403_010033-scaled.jpg" alt="Hostel Building" className="w-full h-48 md:h-56 object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-300" />
              <img src="/images/IMG_4003-150x150.jpg" alt="Hostel Rooms" className="w-full h-48 md:h-56 object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-300" />
            </div>

            <p className="text-sm md:text-base text-gray-700 mb-4 md:mb-6">We offer a fully secured girls' hostel within the campus. The hostel provides:</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-4 md:mb-6">
              {[
                { icon: 'fa-bed', text: 'Comfortable and hygienic rooms' },
                { icon: 'fa-shield-alt', text: '24/7 security' },
                { icon: 'fa-utensils', text: 'Nutritious meals and recreational spaces' },
                { icon: 'fa-user-shield', text: 'Warden supervision to ensure discipline and well-being' }
              ].map((item, index) => (
                <div key={index} className="bg-white p-3 md:p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center">
                  <i className={`fas ${item.icon} text-primary text-2xl md:text-3xl mb-2 md:mb-3`}></i>
                  <p className="text-gray-700 text-xs md:text-sm font-semibold">{item.text}</p>
                </div>
              ))}
            </div>
            <p className="text-sm md:text-base text-gray-600 italic">This ensures a nurturing and home-like environment, allowing female students to focus on their studies and personal development.</p>
          </div>
        </div>

        {/* Laboratories */}
        <div className="mb-12 md:mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-6 md:mb-10 text-gray-800">LABORATORIES</h3>
          <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto pb-4 md:pb-0 -mx-4 md:mx-0 px-4 md:px-0">
            {laboratories.map((lab, index) => (
              <div
                key={index}
                onClick={() => setSelectedLab(lab)}
                className="bg-white rounded-lg shadow-lg p-4 md:p-6 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-t-4 border-primary group cursor-pointer min-w-[250px] md:min-w-0 flex-shrink-0"
              >
                <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 bg-primary/10 rounded-full mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300 mx-auto">
                  <i className={`fas ${lab.icon} text-primary text-lg md:text-2xl`}></i>
                </div>
                <h4 className="text-base md:text-lg font-bold text-center text-gray-800">{lab.name}</h4>
                <p className="text-center text-xs md:text-sm text-primary mt-2">Click to view details</p>
              </div>
            ))}
          </div>

          {/* Modal */}
          {selectedLab && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-2 md:p-4" onClick={() => setSelectedLab(null)}>
              <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <div className="sticky top-0 bg-white border-b p-4 md:p-6 flex justify-between items-center z-10">
                  <div className="flex items-center gap-2 md:gap-3">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <i className={`fas ${selectedLab.icon} text-primary text-base md:text-xl`}></i>
                    </div>
                    <h3 className="text-base md:text-2xl font-bold text-gray-800">{selectedLab.name}</h3>
                  </div>
                  <button onClick={() => setSelectedLab(null)} className="text-gray-500 hover:text-gray-700 text-xl md:text-2xl flex-shrink-0">
                    <i className="fas fa-times"></i>
                  </button>
                </div>

                <div className="p-4 md:p-6">
                  <p className="text-sm md:text-base text-gray-700 mb-4 md:mb-6 leading-relaxed">{selectedLab.description}</p>

                  <h4 className="text-base md:text-xl font-bold mb-3 md:mb-4 text-gray-800">Laboratory Images</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                    {selectedLab.images.map((img, idx) => (
                      <img
                        key={idx}
                        src={img}
                        alt={`${selectedLab.name} ${idx + 1}`}
                        className="w-full h-48 md:h-64 object-cover rounded-lg shadow-md hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.target.src = '/images/SR-HOSPITAL-1.png';
                        }}
                      />                    ))}                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Library and Research Resources */}
        <div className="mb-12 md:mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-6 md:mb-10 text-gray-800">LIBRARY AND RESEARCH RESOURCES</h3>

          <div className="bg-gradient-to-br from-white to-primary/5 rounded-lg shadow-lg p-4 md:p-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex items-center gap-2 md:gap-3 mb-6 md:mb-8">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <i className="fas fa-book-reader text-primary text-xl md:text-3xl"></i>
              </div>
              <div>
                <h4 className="text-lg md:text-3xl font-bold text-gray-800">On-Campus Library</h4>
                <p className="text-xs md:text-base text-gray-600 italic">A hub for academic enrichment & professional exploration</p>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative mb-6 md:mb-8 rounded-xl overflow-hidden shadow-2xl group">
              <img
                src="/images/facilities/library-main.jpg"
                alt="Library Main View"
                className="w-full h-56 md:h-96 object-cover group-hover:scale-110 transition-transform duration-700"
                onError={(e) => {
                  e.target.src = '/images/SR-HOSPITAL-1.png';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                <div className="p-4 md:p-6 text-white">
                  <h5 className="text-base md:text-2xl font-bold mb-1 md:mb-2">Modern Learning Environment</h5>
                  <p className="text-xs md:text-sm">State-of-the-art facilities for comprehensive learning</p>
                </div>
              </div>
            </div>

            {/* Features with Images */}
            <div className="flex md:grid md:grid-cols-2 gap-3 md:gap-6 mb-6 md:mb-8 overflow-x-auto pb-4 md:pb-0 -mx-4 md:mx-0 px-4 md:px-0">
              {[
                { icon: 'fa-book-open', title: 'Latest textbooks, reference guides, and journals', img: '/images/facilities/library-books.jpg', fallback: '/images/SR-HOSPITAL-2.png' },
                { icon: 'fa-users', title: 'Dedicated study areas for individual and group learning', img: '/images/facilities/library-study.jpg', fallback: '/images/WhatsApp-Image-2020-07-17-at-22.41.11-1.jpeg-copy-1024x682.png' },
                { icon: 'fa-search', title: 'Research support materials to encourage evidence-based practice', img: '/images/facilities/library-research.jpg', fallback: '/images/IMG-20200727-WA0017.jpg' },
                { icon: 'fa-archive', title: 'Access to course-specific syllabi and archives', img: '/images/facilities/library-archive.jpg', fallback: '/images/IMG-20200727-WA0032.jpg' }
              ].map((item, index) => (
                <div key={index} className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 min-w-[280px] md:min-w-0 flex-shrink-0">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-40 md:h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = item.fallback;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex items-end p-3 md:p-4">
                    <div className="text-white">
                      <i className={`fas ${item.icon} text-lg md:text-2xl mb-1 md:mb-2`}></i>
                      <p className="font-semibold text-xs md:text-sm">{item.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Multi-Purpose Hall & Seminar Hall */}
        <div className="mb-12 md:mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-6 md:mb-10 text-gray-800">ADDITIONAL FACILITIES</h3>
          
          {/* Multi-Purpose Hall */}
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-8 mb-6 md:mb-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <i className="fas fa-building text-primary text-lg md:text-2xl"></i>
              </div>
              <h4 className="text-lg md:text-2xl font-bold text-gray-800">Multi-Purpose Hall</h4>
            </div>
            
            <div className="flex md:grid md:grid-cols-3 gap-3 md:gap-4 mb-4 md:mb-6 overflow-x-auto overflow-y-hidden pb-4 md:pb-0 -mx-4 md:mx-0 px-4 md:px-0">
              <img src="/images/facilities/multipurpose-1.jpg" alt="Multi-Purpose Hall" className="w-full md:w-auto h-40 md:h-48 object-cover rounded-lg shadow-md min-w-[280px] md:min-w-0 flex-shrink-0" onError={(e) => { e.target.src = '/images/SR-HOSPITAL-1.png'; }} />
              <img src="/images/facilities/multipurpose-2.jpg" alt="Hall Events" className="w-full md:w-auto h-40 md:h-48 object-cover rounded-lg shadow-md min-w-[280px] md:min-w-0 flex-shrink-0" onError={(e) => { e.target.src = '/images/SR-HOSPITAL-2.png'; }} />
              <img src="/images/facilities/multipurpose-3.jpg" alt="Hall Interior" className="w-full md:w-auto h-40 md:h-48 object-cover rounded-lg shadow-md min-w-[280px] md:min-w-0 flex-shrink-0" onError={(e) => { e.target.src = '/images/IMG-20200727-WA0015.jpg'; }} />
            </div>
            
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">Our spacious multi-purpose hall serves as a venue for various academic and cultural activities, including seminars, workshops, conferences, cultural events, and student gatherings. The hall is equipped with modern audio-visual systems and comfortable seating arrangements.</p>
          </div>
          
          {/* Seminar Hall */}
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <i className="fas fa-chalkboard-teacher text-primary text-lg md:text-2xl"></i>
              </div>
              <h4 className="text-lg md:text-2xl font-bold text-gray-800">Seminar Hall</h4>
            </div>
            
            <div className="flex md:grid md:grid-cols-3 gap-3 md:gap-4 mb-4 md:mb-6 overflow-x-auto overflow-y-hidden pb-4 md:pb-0 -mx-4 md:mx-0 px-4 md:px-0">
              <img src="/images/facilities/seminar-1.jpg" alt="Seminar Hall" className="w-full md:w-auto h-40 md:h-48 object-cover rounded-lg shadow-md min-w-[280px] md:min-w-0 flex-shrink-0" onError={(e) => { e.target.src = '/images/WhatsApp-Image-2020-07-17-at-22.41.11-1.jpeg-copy-1024x682.png'; }} />
              <img src="/images/facilities/seminar-2.jpg" alt="Seminar Session" className="w-full md:w-auto h-40 md:h-48 object-cover rounded-lg shadow-md min-w-[280px] md:min-w-0 flex-shrink-0" onError={(e) => { e.target.src = '/images/WhatsApp-Image-2020-07-17-at-22.41.13.jpeg-copy-1024x682.png'; }} />
              <img src="/images/facilities/seminar-3.jpg" alt="Seminar Setup" className="w-full md:w-auto h-40 md:h-48 object-cover rounded-lg shadow-md min-w-[280px] md:min-w-0 flex-shrink-0" onError={(e) => { e.target.src = '/images/IMG-20200727-WA0017.jpg'; }} />
            </div>
            
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">The dedicated seminar hall provides an ideal environment for academic presentations, guest lectures, training sessions, and interactive learning. Equipped with modern presentation tools, projectors, and sound systems, it facilitates effective knowledge sharing and professional development.</p>
          </div>
        </div>

        {/* Transportation Facilities */}
        <div className="mb-12 md:mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-6 md:mb-10 text-gray-800">TRANSPORTATION FACILITIES</h3>
          
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <i className="fas fa-bus text-primary text-lg md:text-2xl"></i>
              </div>
              <h4 className="text-lg md:text-2xl font-bold text-gray-800">Student Transportation</h4>
            </div>
            
            <div className="flex md:grid md:grid-cols-3 gap-3 md:gap-4 mb-4 md:mb-6 overflow-x-auto overflow-y-hidden pb-4 md:pb-0 -mx-4 md:mx-0 px-4 md:px-0">
              <img src="/images/facilities/transport-1.jpg" alt="College Bus" className="w-full md:w-auto h-40 md:h-48 object-cover rounded-lg shadow-md min-w-[280px] md:min-w-0 flex-shrink-0" onError={(e) => { e.target.src = '/images/SR-HOSPITAL-1.png'; }} />
              <img src="/images/facilities/transport-2.jpg" alt="Transportation Service" className="w-full md:w-auto h-40 md:h-48 object-cover rounded-lg shadow-md min-w-[280px] md:min-w-0 flex-shrink-0" onError={(e) => { e.target.src = '/images/SR-HOSPITAL-2.png'; }} />
              <img src="/images/facilities/transport-3.jpg" alt="Bus Fleet" className="w-full md:w-auto h-40 md:h-48 object-cover rounded-lg shadow-md min-w-[280px] md:min-w-0 flex-shrink-0" onError={(e) => { e.target.src = '/images/IMG-20200727-WA0015.jpg'; }} />
            </div>
            
            <p className="text-sm md:text-base text-gray-700 mb-4 leading-relaxed">We provide safe and reliable transportation services for students commuting from various locations. Our fleet of well-maintained buses ensures comfortable travel with:</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {[
                { icon: 'fa-route', text: 'Multiple routes covering key areas' },
                { icon: 'fa-clock', text: 'Timely and scheduled services' },
                { icon: 'fa-shield-alt', text: 'Safe and secure travel' },
                { icon: 'fa-user-tie', text: 'Experienced drivers' }
              ].map((item, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-primary/5 p-3 md:p-4 rounded-lg border-l-4 border-primary hover:shadow-lg transition-all duration-300 text-center">
                  <i className={`fas ${item.icon} text-primary text-xl md:text-2xl mb-2`}></i>
                  <p className="text-gray-700 text-xs md:text-sm font-semibold">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
