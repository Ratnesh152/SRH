import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [counters, setCounters] = useState({ beds: 0, doctors: 0, students: 0, years: 0 })
  const [selectedDoctor, setSelectedDoctor] = useState(0)
  const [showBooking, setShowBooking] = useState(false)
  const [selectedFacility, setSelectedFacility] = useState(null)
  const statsRef = useRef(null)

  const facilitiesData = [
    { icon: 'fa-procedures', title: 'Modern ICU', desc: 'Advanced intensive care with 24/7 monitoring', color: 'from-red-500 to-orange-500', fullDesc: 'Our state-of-the-art Intensive Care Unit (ICU) is equipped with the latest medical technology and monitoring systems. We provide round-the-clock critical care services with experienced intensivists and trained nursing staff.', features: ['24/7 Critical Care', 'Advanced Ventilators', 'Cardiac Monitoring', 'Trained ICU Staff', 'Emergency Response Team', 'Infection Control Protocols'], images: ['/images/facilities/icu-1.jpg', '/images/facilities/icu-2.jpg', '/images/facilities/icu-3.jpg'] },
    { icon: 'fa-x-ray', title: 'Radiology Lab', desc: 'Digital X-Ray, CT Scan, MRI facilities', color: 'from-blue-500 to-cyan-500', fullDesc: 'Our Radiology Department offers comprehensive diagnostic imaging services using cutting-edge technology. We provide accurate and timely diagnostic reports to aid in effective treatment planning.', features: ['Digital X-Ray', 'CT Scan', 'MRI Imaging', 'Ultrasound', 'Mammography', 'Expert Radiologists'], images: ['/images/facilities/radiology-1.jpg', '/images/facilities/radiology-2.jpg', '/images/facilities/radiology-3.jpg'] },
    { icon: 'fa-syringe', title: 'Operation Theater', desc: 'Fully equipped modular OT with latest technology', color: 'from-green-500 to-teal-500', fullDesc: 'Our modular operation theaters are designed to international standards with laminar air flow systems and advanced surgical equipment. We conduct various surgical procedures with pre-operative and post-operative care.', features: ['Modular Design', 'Laminar Air Flow', 'Advanced Surgical Equipment', 'Sterilization Unit', 'Recovery Room', 'Emergency OT'], images: ['/images/facilities/ot-1.jpg', '/images/facilities/ot-2.jpg', '/images/facilities/ot-3.jpg'] },
    { icon: 'fa-vial', title: 'Pathology Lab', desc: 'Automated testing with accurate results', color: 'from-purple-500 to-pink-500', fullDesc: 'Our fully automated pathology laboratory provides comprehensive diagnostic testing services. We offer blood tests, urine analysis, biochemistry, microbiology, and histopathology with strict quality control.', features: ['Automated Analyzers', 'Blood Tests', 'Biochemistry', 'Microbiology', 'Histopathology', 'Quick Reports'], images: ['/images/facilities/pathology-1.jpg', '/images/facilities/pathology-2.jpg', '/images/facilities/pathology-3.jpg'] },
    { icon: 'fa-heartbeat', title: 'Cardiac Care', desc: 'Specialized cardiac monitoring unit', color: 'from-red-600 to-pink-600', fullDesc: 'Our Cardiac Care Unit provides specialized care for patients with heart conditions. We offer comprehensive cardiac services including ECG, 2D Echo, TMT, and continuous cardiac monitoring.', features: ['ECG & 2D Echo', 'Cardiac Monitoring', 'Emergency Care', 'Expert Cardiologists', 'Cardiac Rehabilitation', 'Preventive Cardiology'], images: ['/images/facilities/cardiac-1.jpg', '/images/facilities/cardiac-2.jpg', '/images/facilities/cardiac-3.jpg'] },
    { icon: 'fa-baby', title: 'NICU', desc: 'Neonatal intensive care for newborns', color: 'from-indigo-500 to-purple-500', fullDesc: 'Our Neonatal Intensive Care Unit (NICU) provides specialized care for premature and critically ill newborns. Equipped with incubators, phototherapy units, and neonatal ventilators for the best care.', features: ['Neonatal Ventilators', 'Incubators', 'Phototherapy', 'Kangaroo Care', '24/7 Monitoring', 'Expert Neonatologists'], images: ['/images/facilities/nicu-1.jpg', '/images/facilities/nicu-2.jpg', '/images/facilities/nicu-3.jpg'] }
  ]

  const goToAppointment = () => {
    navigate('/appointment')
  }
  const goToLeadership = () => {
    navigate('/about/leadership')
  }
  const slides = [
    '/images/home/header/1.jpg',
    '/images/home/header/2.jpg',
    '/images/home/header/3.jpg',
    '/images/home/header/2.jpg',
    '/images/home/header/1.jpg',
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateCounters()
      }
    }, { threshold: 0.5 })
    if (statsRef.current) observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [])

  const animateCounters = () => {
    const targets = { beds: 100, doctors: 50, students: 500, years: 8 }
    const duration = 2000
    const steps = 60
    let current = 0
    const interval = setInterval(() => {
      current++
      setCounters({
        beds: Math.floor((targets.beds / steps) * current),
        doctors: Math.floor((targets.doctors / steps) * current),
        students: Math.floor((targets.students / steps) * current),
        years: Math.floor((targets.years / steps) * current)
      })
      if (current >= steps) clearInterval(interval)
    }, duration / steps)
  }

  const handleMouseMove = (e, index) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20
    card.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${y}deg) scale3d(1.05, 1.05, 1.05)`
  }

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)'
  }

  return (
    <>
      <section className="relative min-h-[50vh] md:min-h-[60vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {slides.map((slide, index) => (
            <div key={index} className={`slide absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
              <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url('${slide}')` }}></div>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-primary/20 to-secondary/30"></div>
            </div>
          ))}
        </div>

        <div className="relative z-10 text-center text-white px-2 max-w-6xl mx-auto -mt-16 md:-mt-20 lg:-mt-24">
          <div className="hero-content">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-2 py-2 mb-2 md:mb-4">
              <i className="fas fa-hospital text-accent mr-2"></i>
              <span className="text-sm font-medium">Welcome to S.R. Hospital</span>
            </div>
            <h1 className="text-2xl md:text-4xl lg:text-6xl xl:text-7xl font-bold font-poppins mb-4 md:mb-6 leading-tight">
              Excellence in <span className="text-accent">Healthcare</span>
            </h1>
            <p className="text-sm md:text-lg lg:text-xl xl:text-2xl mb-4 md:mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
              Providing comprehensive medical services and world-class nursing education since 2017
            </p>
            <div className="flex flex-row gap-2 md:gap-4 justify-center items-center">
              <a href="#services" className="bg-accent hover:bg-accent/90 text-white px-4 py-2 md:px-8 md:py-4 rounded-full font-semibold text-xs md:text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center gap-1 md:gap-2">
                <i className="fas fa-stethoscope"></i> Services
              </a>
              <a href="/courses" className="border-2 border-white text-white hover:bg-white hover:text-primary px-4 py-2 md:px-8 md:py-4 rounded-full font-semibold text-xs md:text-lg transition-all duration-300 hover:scale-105 flex items-center gap-1 md:gap-2">
                <i className="fas fa-graduation-cap"></i> Courses
              </a>
            </div>
          </div>
        </div>

        <button onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)} className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 md:w-16 md:h-16 bg-white/10 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:scale-110 transition-all duration-300">
          <i className="fas fa-chevron-left text-lg md:text-xl"></i>
        </button>
        <button onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)} className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 md:w-16 md:h-16 bg-white/10 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:scale-110 transition-all duration-300">
          <i className="fas fa-chevron-right text-lg md:text-xl"></i>
        </button>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-4">
          {slides.map((_, index) => (
            <button key={index} onClick={() => setCurrentSlide(index)} className={`w-4 h-4 rounded-full border-2 border-gray-800 shadow-lg hover:scale-110 transition-all duration-300 ${index === currentSlide ? 'bg-accent' : 'bg-gray-400'}`}></button>
          ))}
        </div>
      </section>

      <section ref={statsRef} id="stats" className="bg-white py-16 shadow-xl relative z-10 -mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow duration-300 animate-[spin_3s_ease-in-out_infinite]" style={{ animationDirection: 'alternate' }}>
                <i className="fas fa-hospital text-white text-2xl"></i>
              </div>
              <h3 className="text-3xl font-bold text-primary mb-2 font-poppins">{counters.beds}+</h3>
              <p className="text-gray-600 font-medium">Hospital Beds</p>
            </div>
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow duration-300 animate-[spin_3s_ease-in-out_infinite]" style={{ animationDirection: 'alternate', animationDelay: '0.2s' }}>
                <i className="fas fa-user-md text-white text-2xl"></i>
              </div>
              <h3 className="text-3xl font-bold text-primary mb-2 font-poppins">{counters.doctors}+</h3>
              <p className="text-gray-600 font-medium">Expert Doctors</p>
            </div>
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow duration-300 animate-[spin_3s_ease-in-out_infinite]" style={{ animationDirection: 'alternate', animationDelay: '0.4s' }}>
                <i className="fas fa-graduation-cap text-white text-2xl"></i>
              </div>
              <h3 className="text-3xl font-bold text-primary mb-2 font-poppins">{counters.students}+</h3>
              <p className="text-gray-600 font-medium">Our Alumni</p>
            </div>
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow duration-300 animate-[spin_3s_ease-in-out_infinite]" style={{ animationDirection: 'alternate', animationDelay: '0.6s' }}>
                <i className="fas fa-award text-white text-2xl"></i>
              </div>
              <h3 className="text-3xl font-bold text-primary mb-2 font-poppins">{counters.years}+</h3>
              <p className="text-gray-600 font-medium">Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="section-header">
            <h2>Our Services</h2>
            <p>Comprehensive healthcare and educational services</p>
          </div>
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory -mx-4 md:mx-0 px-4 md:px-0">
            {[
              { icon: 'fa-user-nurse', title: 'Nursing Education', desc: 'Comprehensive nursing programs including GNM and ANM courses with practical training.', color: 'from-green-500 to-emerald-500' },
              { icon: 'fa-stethoscope', title: 'General Medicine', desc: 'Complete medical care for various health conditions with experienced physicians.', color: 'from-orange-500 to-amber-500' },
              { icon: 'fa-microscope', title: 'Pathology Lab', desc: 'Advanced diagnostic services with modern laboratory equipment and accurate test results.', color: 'from-purple-500 to-indigo-500' },
              { icon: 'fa-heartbeat', title: 'Emergency Care', desc: '24/7 emergency medical services with state-of-the-art equipment and experienced medical staff.', color: 'from-red-500 to-pink-500' },
              { icon: 'fa-baby', title: 'Pediatric Care', desc: 'Specialized care for infants, children, and adolescents with dedicated pediatric specialists.', color: 'from-blue-500 to-cyan-500'},
              { icon: 'fa-bed', title: 'Inpatient Care', desc: 'Comfortable accommodation with round-the-clock medical supervision and care.', color: 'from-teal-500 to-cyan-500' }
            ].map((service, i) => (
              <div key={i} onMouseMove={(e) => handleMouseMove(e, i)} onMouseLeave={handleMouseLeave} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center w-[85vw] max-w-[320px] md:w-auto flex-shrink-0 snap-center flex flex-col" style={{ transformStyle: 'preserve-3d', transition: 'transform 0.3s ease' }}>
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`} style={{ transform: 'translateZ(50px)' }}>
                  <i className={`fas ${service.icon} text-white text-2xl`}></i>
                </div>
                <h3 className="text-lg font-bold mb-3" style={{ transform: 'translateZ(30px)' }}>{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed" style={{ transform: 'translateZ(20px)' }}>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fixed bottom-20 right-8 z-50">
        <button onClick={() => setShowBooking(!showBooking)} className="w-16 h-16 bg-red-600 hover:bg-red-700 rounded-full shadow-2xl flex items-center justify-center text-white text-2xl animate-pulse hover:scale-110 transition-all duration-300">
          <i className="fas fa-ambulance"></i>
        </button>
        {showBooking && (
          <div className="absolute bottom-20 right-0 w-80 bg-white rounded-2xl shadow-2xl p-6 animate-[slideUp_0.3s_ease]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-red-600">Emergency Contact</h3>
              <button onClick={() => setShowBooking(false)} className="text-gray-500 hover:text-gray-700">
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="space-y-3">
              <a href="tel:+911234567890" className="flex items-center gap-3 p-3 bg-red-50 rounded-lg hover:bg-red-100 transition-colors">
                <i className="fas fa-phone-alt text-red-600 text-xl"></i>
                <div>
                  <p className="text-xs text-gray-600">Emergency</p>
                  <p className="font-bold text-red-600">+91 6203959883</p>
                </div>
              </a>
              <a href="tel:+911234567891" className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                <i className="fas fa-hospital text-blue-600 text-xl"></i>
                <div>
                  <p className="text-xs text-gray-600">Reception</p>
                  <p className="font-bold text-blue-600">+91 8006994833</p>
                </div>
              </a>
              <button onClick={goToAppointment} className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all">
                <i className="fas fa-calendar-check mr-2"></i>Book Appointment
              </button>
            </div>
          </div>
        )}
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">Meet Our Leadership</h2>
            <p className="text-gray-600 text-lg">Our Leadership dedicated to Education and Healthcare</p>
          </div>
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-8 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory -mx-4 md:mx-0 px-4 md:px-0">
            {[
              { name: 'Mr. Rajendra Prasad Chaudhary', specialty: 'Chairman', img: '/images/home/doctors/1.jpg', color: 'from-blue-500 to-blue-600' },
              { name: 'Mr. Ajay Pratap Chaudhary', specialty: 'Director', img: '/images/home/doctors/1.jpg', color: 'from-pink-500 to-pink-600' },
              { name: 'Dr. Chetan S. Patali', specialty: 'Principal', img: '/images/home/doctors/1.jpg', color: 'from-green-500 to-green-600' },
              { name: 'Mr. Sumit Prajapati', specialty: 'Vice Principal', img: '/images/home/doctors/1.jpg', color: 'from-purple-500 to-purple-600' }
            ].map((doctor, i) => (
              <div key={i} onMouseEnter={() => setSelectedDoctor(i)} className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 min-w-[280px] md:min-w-0 flex-shrink-0 snap-center" style={{ transformStyle: 'preserve-3d' }}>
                <div className={`h-48 bg-gradient-to-br ${doctor.color} flex items-center justify-center relative overflow-hidden`}>
                  <img src={doctor.img} alt={doctor.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{doctor.name}</h3>
                  <p className="text-primary font-semibold mb-1">{doctor.specialty}</p>
                  
                  <button onClick={goToLeadership} className="w-full bg-primary hover:bg-primary/90 text-white py-2 rounded-lg font-semibold transition-all hover:shadow-lg">
                    Know More
                  </button>
                </div>
                <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <i className="fas fa-star text-yellow-500"></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">Meet Our Specialists</h2>
            <p className="text-gray-600 text-lg">Expert doctors dedicated to your health</p>
          </div>
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-8 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory -mx-4 md:mx-0 px-4 md:px-0">
            {[
              { name: 'Dr. Rajesh Kumar', specialty: 'Cardiologist', exp: '15 Years', img: '/images/home/doctors/1.jpg', color: 'from-blue-500 to-blue-600' },
              { name: 'Dr. Priya Sharma', specialty: 'Pediatrician', exp: '12 Years', img: '/images/home/doctors/1.jpg', color: 'from-pink-500 to-pink-600' },
              { name: 'Dr. Amit Patel', specialty: 'Orthopedic', exp: '18 Years', img: '/images/home/doctors/1.jpg', color: 'from-green-500 to-green-600' },
              { name: 'Dr. Sneha Reddy', specialty: 'Gynecologist', exp: '10 Years', img: '/images/home/doctors/1.jpg', color: 'from-purple-500 to-purple-600' }
            ].map((doctor, i) => (
              <div key={i} onMouseEnter={() => setSelectedDoctor(i)} className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 min-w-[280px] md:min-w-0 flex-shrink-0 snap-center" style={{ transformStyle: 'preserve-3d' }}>
                <div className={`h-48 bg-gradient-to-br ${doctor.color} flex items-center justify-center relative overflow-hidden`}>
                  <img src={doctor.img} alt={doctor.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{doctor.name}</h3>
                  <p className="text-primary font-semibold mb-1">{doctor.specialty}</p>
                  <p className="text-gray-600 text-sm mb-4"><i className="fas fa-briefcase mr-2"></i>{doctor.exp} Experience</p>
                  <button onClick={goToAppointment} className="w-full bg-primary hover:bg-primary/90 text-white py-2 rounded-lg font-semibold transition-all hover:shadow-lg">
                    <i className="fas fa-calendar-alt mr-2"></i>Book Now
                  </button>
                </div>
                <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <i className="fas fa-star text-yellow-500"></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4">World-Class Facilities</h2>
            <p className="text-gray-600 text-lg">State-of-the-art infrastructure for superior healthcare</p>
          </div>
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 overflow-x-auto pb-4 md:pb-0 snap-x snap-mandatory -mx-4 md:mx-0 px-4 md:px-0">
            {facilitiesData.map((facility, i) => (
              <div key={i} className="group relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 overflow-hidden min-w-[280px] md:min-w-0 flex-shrink-0 snap-center" style={{ animation: `slideIn 0.6s ease forwards`, animationDelay: `${i * 0.1}s`, opacity: 0 }}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
                <div className={`w-20 h-20 bg-gradient-to-br ${facility.color} rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                  <i className={`fas ${facility.icon} text-white text-3xl`}></i>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">{facility.title}</h3>
                <p className="text-gray-600 mb-4">{facility.desc}</p>
                <button onClick={() => setSelectedFacility(facility)} className="text-primary font-semibold hover:gap-3 flex items-center gap-2 transition-all group-hover:translate-x-2">
                  Explore <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 bg-yellow-100 px-6 py-3 rounded-full mb-4">
              <i className="fas fa-trophy text-yellow-600 text-2xl animate-bounce"></i>
              <span className="font-bold text-yellow-800">Our Achievements</span>
            </div>
            <h2 className="text-4xl font-bold text-primary mb-4">Awards & Certifications</h2>
            <p className="text-gray-600 text-lg">Recognized excellence in healthcare and education</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: 'fa-certificate', title: 'Indian Nursing Council (INC)', year: 'New Delhi', logo: '/images/home/certifications/1.jpg' },
              { icon: 'fa-award', title: 'Atal Bihari Vajpayee Medical University (ABVMU)', year: 'Lucknow', logo: '/images/home/certifications/2.jpg' },
              { icon: 'fa-medal', title: 'NABH Accredited', year: '2021', logo: '/images/home/certifications/3.jpg' },
              { icon: 'fa-star', title: 'Uttar Pradesh State Medical Faculty (UPSMF)', year: 'Lucknow', logo: '/images/home/certifications/4.jpg' },
              { icon: 'fa-graduation-cap', title: 'U.P. Nurses and Midwives Council', year: 'Uttar Pradesh', logo: '/images/home/certifications/5.jpg' },
              { icon: 'fa-shield-alt', title: 'Directorate of Medical and Health Services', year: 'Govt.of UP', logo: '/images/home/certifications/6.jpg' },
              { icon: 'fa-heart', title: 'Ministry of Health & Family Welfare', year: 'Govt. of India', logo: '/images/home/certifications/7.jpg' },
              { icon: 'fa-trophy', title: 'Relevant Paramedical Boards', year: 'Boards', logo: '/images/home/certifications/8.jpg' }
            ].map((achievement, i) => (
              <div key={i} className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 text-center" style={{ animation: `popIn 0.5s ease forwards`, animationDelay: `${i * 0.1}s`, opacity: 0, transform: 'scale(0)' }}>
                <div className="w-auto h-40 bg-white border-2 border-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:border-yellow-400 transition-all duration-300 shadow-md overflow-hidden p-2">
                  <img src={achievement.logo} alt={achievement.title} className="w-full h-full object-contain" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }} />
                  <div className="w-full h-full bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl hidden items-center justify-center">
                    <i className={`fas ${achievement.icon} text-white text-2xl`}></i>
                  </div>
                </div>
                <h3 className="font-bold text-gray-800 mb-1">{achievement.title}</h3>
                <p className="text-sm text-gray-500">{achievement.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 bg-gradient-to-br from-primary via-secondary to-accent relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center text-white mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose Us?</h2>
            <p className="text-xl opacity-90">Experience healthcare excellence with cutting-edge technology</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'fa-shield-alt', title: 'Certified & Accredited', desc: 'Recognized by medical councils and educational boards' },
              { icon: 'fa-clock', title: '24/7 Availability', desc: 'Round-the-clock emergency and medical services' },
              { icon: 'fa-hand-holding-heart', title: 'Patient-Centered Care', desc: 'Compassionate treatment with personalized attention' }
            ].map((item, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105" style={{ animation: `float ${3 + i}s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }}>
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <i className={`fas ${item.icon} text-white text-2xl`}></i>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                <p className="text-white/80">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {selectedFacility && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setSelectedFacility(null)}>
          <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-[slideUp_0.4s_ease]" onClick={(e) => e.stopPropagation()}>
            <div className={`relative h-64 bg-gradient-to-br ${selectedFacility.color} flex items-center justify-center`}>
              <div className="w-24 h-24 bg-white/20 backdrop-blur-lg rounded-3xl flex items-center justify-center">
                <i className={`fas ${selectedFacility.icon} text-white text-5xl`}></i>
              </div>
              <button onClick={() => setSelectedFacility(null)} className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all">
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            <div className="p-8 md:p-12">
              <h2 className="text-4xl font-bold text-primary mb-4">{selectedFacility.title}</h2>
              <p className="text-gray-700 text-lg mb-8 leading-relaxed">{selectedFacility.fullDesc}</p>

              <h3 className="text-2xl font-bold text-gray-800 mb-6">Key Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {selectedFacility.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-gradient-to-r from-primary/5 to-accent/5 p-4 rounded-xl">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="fas fa-check text-white"></i>
                    </div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-6">Facility Images</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {selectedFacility.images.map((img, idx) => (
                  <div key={idx} className="relative group overflow-hidden rounded-2xl shadow-lg">
                    <img src={img} alt={`${selectedFacility.title} ${idx + 1}`} className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" onError={(e) => { e.target.src = '/images/SR-HOSPITAL-1.png' }} />
                  </div>
                ))}
              </div>

              <button onClick={goToAppointment} className="w-full bg-gradient-to-r from-primary to-accent text-white py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all hover:scale-105">
                <i className="fas fa-calendar-check mr-2"></i>Book Appointment
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes popIn {
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </>
  )
}
