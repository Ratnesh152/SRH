import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { API_URL } from '../config'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [admissionOpen, setAdmissionOpen] = useState(false)
  const [academicsOpen, setAcademicsOpen] = useState(false)
  const [themeOpen, setThemeOpen] = useState(false)
  const [marquees, setMarquees] = useState([])
  const { theme, setTheme } = useTheme()
  const location = useLocation()

  const themes = [
    { name: 'blue', color: '#2563eb' },
    { name: 'green', color: '#10b981' },
    { name: 'purple', color: '#8b5cf6' },
    { name: 'red', color: '#ef4444' },
    { name: 'orange', color: '#f97316' },
    { name: 'pink', color: '#ec4899' },
    { name: 'teal', color: '#14b8a6' },
    { name: 'indigo', color: '#6366f1' },
    { name: 'yellow', color: '#d8b342ff' },
    { name: 'cyan', color: '#06b6d4' },
    { name: 'dark', color: '#1f2937' }
  ]

  useEffect(() => {
    const handleScroll = () => setScrolled(window.pageYOffset > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const fetchMarquees = async () => {
      try {
        const res = await fetch(`${API_URL}/marquee`)
        if (res.ok) {
          const data = await res.json()
          setMarquees(data)
        }
      } catch (error) {
        console.error('Error fetching marquees:', error)
      }
    }
    fetchMarquees()
  }, [])

  return (
    <>
      <div className={`bg-gradient-to-r z-[100000] from-primary to-secondary text-white py-2 px-4 text-sm transition-transform duration-300 ${scrolled ? '-translate-y-full' : ''}`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 text-xs sm:text-sm">
            <span className="flex items-center gap-1"><i className="fas fa-phone text-accent"></i> +91 6203959883</span>
            <span className="flex items-center gap-1"><i className="fas fa-envelope text-accent"></i> info@srhnursing.in</span>
            <a href="/documents/Prospectus.pdf" target="_blank" rel="noopener noreferrer" className="px-3 py-1 bg-accent text-white rounded-full text-xs font-semibold animate-pulse hover:animate-none hover:bg-accent/90">Prospectus</a>
            <Link to="/admission" className={`px-3 py-1 text-white rounded-full text-xs font-semibold animate-pulse hover:animate-none ${
              theme === 'green' 
                ? 'bg-blue-600 hover:bg-blue-700' 
                : 'bg-green-600 hover:bg-green-700'
            }`}>Admission Enquiry</Link>
            <Link to="/appointment" className="px-3 py-1 bg-yellow-500 text-white rounded-full text-xs font-semibold animate-pulse hover:animate-none hover:bg-yellow-600">Appointment</Link>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative group">
              <button className="hidden sm:flex items-center gap-2 hover:text-accent transition-colors">
                <i className="fas fa-palette"></i>
                <span>Theme</span>
              </button>
              <div className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-xl p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <div className="flex gap-2">
                  {themes.map((t) => (
                    <button
                      key={t.name}
                      onClick={() => setTheme(t.name)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${theme === t.name ? 'border-gray-800 scale-110' : 'border-gray-300'}`}
                      style={{ backgroundColor: t.color }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <a href="#" className="hover:text-accent transition-colors"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="hover:text-accent transition-colors"><i className="fab fa-instagram"></i></a>
            <a href="#" className="hover:text-accent transition-colors"><i className="fab fa-x-twitter"></i></a>
            <a href="#" className="hover:text-accent transition-colors"><i className="fab fa-linkedin-in"></i></a>
            <a href="#" className="hover:text-accent transition-colors"><i className="fab fa-youtube"></i></a>
          </div>
        </div>
      </div>

      <nav className="bg-white/95 backdrop-blur-md border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            <Link to="/" className="flex items-center gap-3">
              <img src="/images/logo.png" alt="Logo" className="w-12 h-12" />
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-primary font-poppins">S.R. Hospital</h2>
                <p className="text-xs text-gray-600 hidden sm:block">Medical Institute & Nursing College</p>
              </div>
            </Link>

            <ul className="hidden lg:flex items-center space-x-1">
              <li><Link to="/" className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:bg-primary/10 hover:text-primary ${location.pathname === '/' ? 'bg-primary/10 text-primary' : ''}`}>Home</Link></li>
              <li className="relative group">
                <Link to="/about" className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:bg-primary/10 hover:text-primary flex items-center gap-1 ${location.pathname === '/about' ? 'bg-primary/10 text-primary' : ''}`}>
                  About <i className="fas fa-chevron-down text-xs group-hover:rotate-180 transition-transform"></i>
                </Link>
                <ul className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <li><Link to="/about/institute" className="block px-4 py-3 text-sm hover:bg-primary hover:text-white rounded-t-xl transition-colors">Institute</Link></li>
                  <li><Link to="/about/leadership" className="block px-4 py-3 text-sm hover:bg-primary hover:text-white transition-colors">Our Leadership</Link></li>
                  <li><Link to="/about/vision" className="block px-4 py-3 text-sm hover:bg-primary hover:text-white transition-colors">Our Vision</Link></li>
                  <li><Link to="/anti-ragging" className="block px-4 py-3 text-sm hover:bg-primary hover:text-white rounded-b-xl transition-colors">Anti-Ragging</Link></li>
                </ul>
              </li>
              <li className="relative group">
                <Link to="/admission" className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:bg-primary/10 hover:text-primary flex items-center gap-1 ${location.pathname.startsWith('/admission') ? 'bg-primary/10 text-primary' : ''}`}>
                  Admission <i className="fas fa-chevron-down text-xs group-hover:rotate-180 transition-transform"></i>
                </Link>
                <ul className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <li><Link to="/admission/apply" className="block px-4 py-3 text-sm hover:bg-primary hover:text-white rounded-t-xl transition-colors">Admission</Link></li>
                  <li><Link to="/admission/hostel" className="block px-4 py-3 text-sm hover:bg-primary hover:text-white transition-colors">Hostel</Link></li>
                  <li><Link to="/admission/transportation" className="block px-4 py-3 text-sm hover:bg-primary hover:text-white rounded-b-xl transition-colors">Transportation</Link></li>
                </ul>
              </li>
              <li><Link to="/news" className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:bg-primary/10 hover:text-primary ${location.pathname === '/news' ? 'bg-primary/10 text-primary' : ''}`}>News & Events</Link></li>
              <li className="relative group">
                <Link to="/academics" className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:bg-primary/10 hover:text-primary flex items-center gap-1 ${location.pathname.startsWith('/academics') ? 'bg-primary/10 text-primary' : ''}`}>
                  Academics <i className="fas fa-chevron-down text-xs group-hover:rotate-180 transition-transform"></i>
                </Link>
                <ul className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <li><Link to="/academics/courses" className="block px-4 py-3 text-sm hover:bg-primary hover:text-white rounded-t-xl transition-colors">Courses</Link></li>
                  <li><Link to="/academics/facilities" className="block px-4 py-3 text-sm hover:bg-primary hover:text-white transition-colors">Facilities</Link></li>
                  <li><Link to="/academics/faculty" className="block px-4 py-3 text-sm hover:bg-primary hover:text-white transition-colors">Faculty</Link></li>
                  <li><Link to="/academics/result" className="block px-4 py-3 text-sm hover:bg-primary hover:text-white transition-colors">Result</Link></li>
                  <li><Link to="/academics/elibrary" className="block px-4 py-3 text-sm hover:bg-primary hover:text-white transition-colors">eLibrary</Link></li>
                  <li><Link to="/placement" className="block px-4 py-3 text-sm hover:bg-primary hover:text-white rounded-b-xl transition-colors">Placement Cell</Link></li>
                </ul>
              </li>

              <li><Link to="/contact" className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:bg-primary/10 hover:text-primary ${location.pathname === '/contact' ? 'bg-primary/10 text-primary' : ''}`}>Contact</Link></li>
              <li><Link to="/gallery" className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:bg-primary/10 hover:text-primary ${location.pathname === '/gallery' ? 'bg-primary/10 text-primary' : ''}`}>Gallery</Link></li>
            </ul>

            <div className="flex items-center gap-3">
              <Link to="/login" className="hidden sm:inline-flex bg-accent hover:bg-accent/90 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all">
                <i className="fas fa-user mr-2"></i>Login
              </Link>
              <button className="lg:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                <div className="w-6 h-6 flex flex-col justify-center">
                  <span className={`w-5 h-0.5 bg-gray-600 transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                  <span className={`w-5 h-0.5 bg-gray-600 mt-1 transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                  <span className={`w-5 h-0.5 bg-gray-600 mt-1 transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
                </div>
              </button>
            </div>
          </div>

        </div>
      </nav>

      <div className={`lg:hidden fixed top-0 right-0 h-full w-[70%] bg-white shadow-2xl transform transition-transform duration-300 overflow-y-auto ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`} style={{ zIndex: 9999 }}>
        <div className="p-6">
          <button onClick={() => setMobileMenuOpen(false)} className="absolute top-4 right-4 text-2xl text-gray-600 hover:text-primary">
            <i className="fas fa-times"></i>
          </button>
          <div className="flex items-center gap-3 mb-8">
            <img src="/images/logo.png" alt="Logo" className="w-12 h-12" />
            <div>
              <h2 className="text-lg font-bold text-primary font-poppins">S.R. Hospital</h2>
              <p className="text-xs text-gray-600">Medical Institute</p>
            </div>
          </div>
          <div className="space-y-2">
            <Link to="/" className="block px-4 py-3 text-sm font-semibold hover:bg-primary/10 hover:text-primary rounded-lg transition-colors" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <div>
              <button onClick={() => setAboutOpen(!aboutOpen)} className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold hover:bg-primary/10 hover:text-primary rounded-lg transition-colors">
                About <i className={`fas fa-chevron-down transition-transform ${aboutOpen ? 'rotate-180' : ''}`}></i>
              </button>
              <div className={`pl-4 space-y-1 overflow-hidden transition-all ${aboutOpen ? 'max-h-96' : 'max-h-0'}`}>
                <Link to="/about/institute" className="block px-4 py-2 text-sm text-gray-600 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Institute</Link>
                <Link to="/about/leadership" className="block px-4 py-2 text-sm text-gray-600 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Our Leadership</Link>
                <Link to="/about/vision" className="block px-4 py-2 text-sm text-gray-600 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Our Vision</Link>
                <Link to="/anti-ragging" className="block px-4 py-2 text-sm text-gray-600 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Anti-Ragging</Link>
              </div>
            </div>
            <div>
              <button onClick={() => setAdmissionOpen(!admissionOpen)} className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold hover:bg-primary/10 hover:text-primary rounded-lg transition-colors">
                Admission <i className={`fas fa-chevron-down transition-transform ${admissionOpen ? 'rotate-180' : ''}`}></i>
              </button>
              <div className={`pl-4 space-y-1 overflow-hidden transition-all ${admissionOpen ? 'max-h-96' : 'max-h-0'}`}>
                <Link to="/admission/apply" className="block px-4 py-2 text-sm text-gray-600 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Admission</Link>
                <Link to="/admission/hostel" className="block px-4 py-2 text-sm text-gray-600 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Hostel</Link>
                <Link to="/admission/transportation" className="block px-4 py-2 text-sm text-gray-600 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Transportation</Link>
              </div>
            </div>
            <Link to="/news" className="block px-4 py-3 text-sm font-semibold hover:bg-primary/10 hover:text-primary rounded-lg transition-colors" onClick={() => setMobileMenuOpen(false)}>News & Events</Link>
            <div>
              <button onClick={() => setAcademicsOpen(!academicsOpen)} className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold hover:bg-primary/10 hover:text-primary rounded-lg transition-colors">
                Academics <i className={`fas fa-chevron-down transition-transform ${academicsOpen ? 'rotate-180' : ''}`}></i>
              </button>
              <div className={`pl-4 space-y-1 overflow-hidden transition-all ${academicsOpen ? 'max-h-96' : 'max-h-0'}`}>
                <Link to="/academics/courses" className="block px-4 py-2 text-sm text-gray-600 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Courses</Link>
                <Link to="/academics/facilities" className="block px-4 py-2 text-sm text-gray-600 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Facilities</Link>
                <Link to="/academics/faculty" className="block px-4 py-2 text-sm text-gray-600 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Faculty</Link>
                <Link to="/academics/result" className="block px-4 py-2 text-sm text-gray-600 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Result</Link>
                <Link to="/academics/elibrary" className="block px-4 py-2 text-sm text-gray-600 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>eLibrary</Link>
                <Link to="/placement" className="block px-4 py-2 text-sm text-gray-600 hover:text-primary" onClick={() => setMobileMenuOpen(false)}>Placement Cell</Link>
              </div>
            </div>

            <Link to="/contact" className="block px-4 py-3 text-sm font-semibold hover:bg-primary/10 hover:text-primary rounded-lg transition-colors" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            <Link to="/gallery" className="block px-4 py-3 text-sm font-semibold hover:bg-primary/10 hover:text-primary rounded-lg transition-colors" onClick={() => setMobileMenuOpen(false)}>Gallery</Link>
            <Link to="/login" className="block mx-4 mt-4 bg-accent hover:bg-accent/90 text-white px-4 py-3 rounded-lg text-sm font-semibold text-center" onClick={() => setMobileMenuOpen(false)}>
              <i className="fas fa-user mr-2"></i>Login Portal
            </Link>
            <div className="mx-4 mt-6">
              <button onClick={() => setThemeOpen(!themeOpen)} className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold hover:bg-primary/10 hover:text-primary rounded-lg transition-colors">
                <span className="flex items-center gap-2"><i className="fas fa-palette"></i> Select Theme</span>
                <i className={`fas fa-chevron-down transition-transform ${themeOpen ? 'rotate-180' : ''}`}></i>
              </button>
              <div className={`flex flex-col gap-2 mt-2 overflow-hidden transition-all ${themeOpen ? 'max-h-[600px]' : 'max-h-0'}`}>
                {themes.map((t) => (
                  <button
                    key={t.name}
                    onClick={() => setTheme(t.name)}
                    className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${theme === t.name ? 'border-gray-800 bg-gray-100' : 'border-gray-300'}`}
                  >
                    <div className="w-8 h-8 rounded-full" style={{ backgroundColor: t.color }}></div>
                    <span className="capitalize font-medium">{t.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {mobileMenuOpen && <div className="fixed inset-0 bg-black bg-opacity-50 lg:hidden" style={{ zIndex: 9998 }} onClick={() => setMobileMenuOpen(false)}></div>}

      {marquees.length > 0 && (
        <div className={`bg-gradient-to-r from-secondary to-primary text-white py-2 overflow-hidden transition-transform ${scrolled ? '-translate-y-full' : ''}`} onMouseEnter={(e) => e.currentTarget.querySelector('.animate-marquee').style.animationPlayState = 'paused'} onMouseLeave={(e) => e.currentTarget.querySelector('.animate-marquee').style.animationPlayState = 'running'}>
          <div className="whitespace-nowrap animate-marquee text-sm font-medium">
            <span className="inline-block px-4">
              {marquees.map((marquee, index) => (
                <span key={marquee._id}>
                  {marquee.link ? (
                    <a href={marquee.link.startsWith('/uploads') ? `${API_URL.replace('/api', '')}${marquee.link}` : marquee.link} target="_blank" rel="noopener noreferrer" className="underline hover:text-accent mx-2">{marquee.text}</a>
                  ) : (
                    <span className="mx-2">{marquee.text}</span>
                  )}
                  {index < marquees.length - 1 && ' • '}
                </span>
              ))}
            </span>
          </div>
        </div>
      )}
    </>
  )
}
