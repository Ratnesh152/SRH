import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { API_URL } from '../../config'

export default function Library() {
  const navigate = useNavigate()
  const [loginData, setLoginData] = useState({ userId: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const stats = [
    { icon: 'fa-book', value: 10000, suffix: '+', label: 'Books' },
    { icon: 'fa-journal-whills', value: 500, suffix: '+', label: 'Journals' },
    { icon: 'fa-laptop', value: 50, suffix: '+', label: 'Digital Resources' },
    { icon: 'fa-users', value: 200, suffix: '+', label: 'Daily Visitors' }
  ]

  const Counter = ({ end, duration = 2000, suffix = '' }) => {
    const [count, setCount] = useState(0)
    const [isVisible, setIsVisible] = useState(false)
    const counterRef = useRef(null)

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        },
        { threshold: 0.1 }
      )

      if (counterRef.current) {
        observer.observe(counterRef.current)
      }

      return () => observer.disconnect()
    }, [])

    useEffect(() => {
      if (!isVisible) return

      let startTime
      const step = (timestamp) => {
        if (!startTime) startTime = timestamp
        const progress = Math.min((timestamp - startTime) / duration, 1)
        setCount(Math.floor(progress * end))
        if (progress < 1) {
          requestAnimationFrame(step)
        }
      }
      requestAnimationFrame(step)
    }, [isVisible, end, duration])

    return (
      <span ref={counterRef}>
        {count.toLocaleString()}{suffix}
      </span>
    )
  }

  const features = [
    { icon: 'fa-book-open', title: 'Vast Collection', desc: 'Over 10,000 books covering nursing, medical sciences, and general knowledge' },
    { icon: 'fa-laptop-medical', title: 'Digital Library', desc: 'Access e-books, journals, and research papers online 24/7' },
    { icon: 'fa-newspaper', title: 'Journals & Magazines', desc: 'Latest national and international medical journals and magazines' },
    { icon: 'fa-wifi', title: 'Free Wi-Fi', desc: 'High-speed internet connectivity for research and study' },
    { icon: 'fa-chair', title: 'Reading Rooms', desc: 'Spacious and comfortable reading areas with proper lighting' },
    { icon: 'fa-clock', title: 'Extended Hours', desc: 'Open from 8 AM to 6 PM on weekdays for student convenience' }
  ]

  const resources = [
    { category: 'Nursing', count: '3,500+', icon: 'fa-user-nurse' },
    { category: 'Medical Sciences', count: '2,800+', icon: 'fa-stethoscope' },
    { category: 'Anatomy & Physiology', count: '1,200+', icon: 'fa-brain' },
    { category: 'Pharmacology', count: '900+', icon: 'fa-pills' },
    { category: 'Research Papers', count: '1,000+', icon: 'fa-file-medical' },
    { category: 'Reference Books', count: '600+', icon: 'fa-book-medical' }
  ]

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: loginData.userId, password: loginData.password })
      })

      const data = await res.json()

      if (res.ok) {
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
        
        if (data.user.role === 'student') {
          navigate('/student/elibrary')
        } else if (data.user.role === 'faculty') {
          navigate('/faculty/elibrary')
        } else {
          setError('E-Library access is only for students and faculty')
        }
      } else {
        setError(data.message || 'Invalid credentials')
      }
    } catch (error) {
      setError('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="section-header">
          <h2>Library & E-Library</h2>
          <p>Your gateway to knowledge and digital learning resources</p>
        </div>

        {/* Library Hero Image */}
        <div className="mb-12 rounded-lg overflow-hidden shadow-xl">
          <img 
            src="/images/library/library-main.jpg" 
            alt="Library Main Hall"
            className="w-full h-64 md:h-96 object-cover"
            onError={(e) => {
              e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400"%3E%3Crect fill="%23e5e7eb" width="1200" height="400"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="48" fill="%239ca3af"%3ELibrary Main Hall%3C/text%3E%3C/svg%3E'
            }}
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition">
              <i className={`fas ${stat.icon} text-4xl text-primary mb-3`}></i>
              <div className="text-3xl font-bold text-gray-800 mb-1">
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-gray-600 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Library Features */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            <div className="bg-white p-8 rounded-lg shadow-md mb-8">
              <h3 className="text-2xl font-bold mb-6 text-primary">Library Features</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-lg hover:bg-gray-50 transition">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <i className={`fas ${feature.icon} text-primary text-xl`}></i>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">{feature.title}</h4>
                      <p className="text-sm text-gray-600">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Library Gallery */}
            <div className="bg-white p-8 rounded-lg shadow-md mb-8">
              <h3 className="text-2xl font-bold mb-6 text-primary">Library Gallery</h3>
              <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                <div className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition">
                  <img 
                    src="/images/library/reading-room.jpg" 
                    alt="Reading Room"
                    className="w-full h-40 object-cover"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"%3E%3Crect fill="%23dbeafe" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="18" fill="%233b82f6"%3EReading Room%3C/text%3E%3C/svg%3E'
                    }}
                  />
                </div>
                <div className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition">
                  <img 
                    src="/images/library/book-shelves.jpg" 
                    alt="Book Shelves"
                    className="w-full h-40 object-cover"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"%3E%3Crect fill="%23dbeafe" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="18" fill="%233b82f6"%3EBook Shelves%3C/text%3E%3C/svg%3E'
                    }}
                  />
                </div>
                <div className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition">
                  <img 
                    src="/images/library/digital-section.jpg" 
                    alt="Digital Section"
                    className="w-full h-40 object-cover"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"%3E%3Crect fill="%23dbeafe" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="18" fill="%233b82f6"%3EDigital Section%3C/text%3E%3C/svg%3E'
                    }}
                  />
                </div>
                <div className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition">
                  <img 
                    src="/images/library/digital-section.jpg" 
                    alt="Digital Section"
                    className="w-full h-40 object-cover"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"%3E%3Crect fill="%23dbeafe" width="400" height="300"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="18" fill="%233b82f6"%3EDigital Section%3C/text%3E%3C/svg%3E'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Resources by Category */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold mb-6 text-primary">Resources by Category</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {resources.map((resource, idx) => (
                  <div key={idx} className="border border-gray-200 p-4 rounded-lg text-center hover:border-primary hover:shadow-md transition">
                    <i className={`fas ${resource.icon} text-3xl text-primary mb-2`}></i>
                    <div className="font-bold text-lg">{resource.count}</div>
                    <div className="text-sm text-gray-600">{resource.category}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* E-Library Login */}
          <div className="lg:col-span-1 order-1 lg:order-2">
            <div className="bg-gradient-to-br from-primary to-accent p-8 rounded-lg shadow-lg text-white sticky top-4">
              <div className="text-center mb-6">
                <i className="fas fa-book-reader text-5xl mb-4"></i>
                <h3 className="text-2xl font-bold mb-2">E-Library Access</h3>
                <p className="text-sm opacity-90">Login to access digital resources</p>
              </div>

              {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                  {error}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">User ID / Roll Number</label>
                  <div className="relative">
                    <i className="fas fa-user absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    <input
                      type="text"
                      value={loginData.userId}
                      onChange={(e) => setLoginData({...loginData, userId: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
                      placeholder="Enter your ID"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Password</label>
                  <div className="relative">
                    <i className="fas fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginData.password}
                      onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                      className="w-full pl-10 pr-12 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
                      placeholder="Enter password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-white text-primary py-3 rounded-lg font-bold hover:bg-gray-100 transition disabled:opacity-50"
                >
                  {loading ? (
                    <><i className="fas fa-spinner fa-spin mr-2"></i>Logging in...</>
                  ) : (
                    <><i className="fas fa-sign-in-alt mr-2"></i>Login to E-Library</>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-white/20">
                <p className="text-sm text-center mb-3">Need help?</p>
                <div className="space-y-2 text-sm">
                  <a href="#" className="block text-center hover:underline">
                    <i className="fas fa-key mr-2"></i>Forgot Password?
                  </a>
                  <a href="#" className="block text-center hover:underline">
                    <i className="fas fa-user-plus mr-2"></i>New User Registration
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Library Timings Section */}
        <div className="bg-gradient-to-r from-primary to-accent text-white p-8 rounded-lg shadow-md mb-12">
          <div className="text-center mb-8">
            <i className="fas fa-clock text-5xl mb-4"></i>
            <h3 className="text-3xl font-bold mb-2">Library Timings</h3>
            <p className="text-lg opacity-90">Visit us during these hours</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg text-center">
              <div className="text-2xl font-bold mb-2">Monday - Friday</div>
              <div className="text-3xl font-bold mb-2">8:00 AM - 6:00 PM</div>
              <div className="text-sm opacity-90">Regular Working Days</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg text-center">
              <div className="text-2xl font-bold mb-2">Saturday</div>
              <div className="text-3xl font-bold mb-2">8:00 AM - 2:00 PM</div>
              <div className="text-sm opacity-90">Half Day</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg text-center">
              <div className="text-2xl font-bold mb-2">Sunday</div>
              <div className="text-3xl font-bold mb-2 text-red-300">Closed</div>
              <div className="text-sm opacity-90">Weekly Off</div>
            </div>
          </div>
          <div className="mt-8 text-center">
            <p className="text-sm opacity-90"><i className="fas fa-info-circle mr-2"></i>E-Library is accessible 24/7 online</p>
          </div>
        </div>

        {/* Library Rules */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold mb-6 text-primary">Library Rules & Guidelines</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold mb-3 text-green-600"><i className="fas fa-check-circle mr-2"></i>Do's</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2"><i className="fas fa-chevron-right text-primary mt-1"></i><span>Maintain silence in the library premises</span></li>
                <li className="flex items-start gap-2"><i className="fas fa-chevron-right text-primary mt-1"></i><span>Return books within the due date</span></li>
                <li className="flex items-start gap-2"><i className="fas fa-chevron-right text-primary mt-1"></i><span>Handle books and resources with care</span></li>
                <li className="flex items-start gap-2"><i className="fas fa-chevron-right text-primary mt-1"></i><span>Show your library card when borrowing books</span></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-red-600"><i className="fas fa-times-circle mr-2"></i>Don'ts</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2"><i className="fas fa-chevron-right text-red-600 mt-1"></i><span>No eating or drinking inside the library</span></li>
                <li className="flex items-start gap-2"><i className="fas fa-chevron-right text-red-600 mt-1"></i><span>Mobile phones must be on silent mode</span></li>
                <li className="flex items-start gap-2"><i className="fas fa-chevron-right text-red-600 mt-1"></i><span>Do not mark, tear, or damage library materials</span></li>
                <li className="flex items-start gap-2"><i className="fas fa-chevron-right text-red-600 mt-1"></i><span>Avoid loud conversations or group discussions</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
