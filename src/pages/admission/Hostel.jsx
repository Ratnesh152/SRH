import { Link } from 'react-router-dom'

export default function Hostel() {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-br from-primary-600 to-accent-800 overflow-hidden">
        <div className="absolute inset-0 bg-green/30"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full animate-ping"></div>
          <div className="absolute top-20 right-20 w-24 h-24 border-4 border-white rotate-45 animate-spin" style={{ animationDuration: '8s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-40 h-40 border-4 border-white rounded-full animate-pulse"></div>
          <div className="hidden md:block absolute top-1/3 right-1/3 w-28 h-28 border-4 border-white rotate-12 animate-bounce"></div>
          <div className="hidden md:block absolute top-40 left-1/3 w-28 h-28 bg-white" style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)', animation: 'spin 15s linear infinite reverse' }}></div>

          <div className="hidden lg:block absolute top-60 right-1/4 w-28 h-28 bg-white" style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)', animation: 'spin 15s linear infinite reverse' }}></div>
          <div className="hidden md:block absolute bottom-10 right-10 w-28 h-28 bg-white" style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)', animation: 'spin 15s linear infinite reverse' }}></div>
          <div className="hidden lg:block absolute top-1/2 left-20 w-16 h-16 bg-white" style={{ clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)', animation: 'spin 12s linear infinite' }}></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 h-full flex items-center z-10">
          <div className="text-white animate-fade-in">
            <h1 className="text-5xl font-bold mb-4">Hostel Facilities</h1>
            <p className="text-xl mb-6">A secure, hygienic, and supportive environment for students</p>
            <div className="flex flex-wrap gap-4">
              <a href="/documents/hostel-admission-policy.html" target="_blank" rel="noopener noreferrer" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl">
                <i className="fas fa-file-alt mr-2"></i>Hostel Admission Policy
              </a>
              <a href="/documents/hostel-rules.html" target="_blank" rel="noopener noreferrer" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl">
                <i className="fas fa-list-check mr-2"></i>Hostel Rules & Regulations
              </a>
              <Link to="/admission/hostel-fees" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl">
                <i className="fas fa-money-bill-wave mr-2"></i>Fee Structure
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">

          {/* Accommodation Section */}
          <div className="mb-16 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <h2 className="text-3xl font-bold text-blue-800 mb-6">Accommodation & Amenities</h2>
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <i className="fas fa-bed text-blue-600 text-xl mt-1"></i>
                    <span className="text-gray-700">Partially furnished, double-bedded rooms with beds, cupboards, study tables, and chairs</span>
                  </li>
                  <li className="flex gap-3">
                    <i className="fas fa-wind text-blue-600 text-xl mt-1"></i>
                    <span className="text-gray-700">Spacious, airy, clean, and regularly maintained rooms</span>
                  </li>
                  <li className="flex gap-3">
                    <i className="fas fa-bath text-blue-600 text-xl mt-1"></i>
                    <span className="text-gray-700">Modern, hygienic bathrooms and toilets in adequate numbers</span>
                  </li>
                  <li className="flex gap-3">
                    <i className="fas fa-tint text-blue-600 text-xl mt-1"></i>
                    <span className="text-gray-700">Water purifiers and coolers for clean drinking water 24/7</span>
                  </li>
                </ul>
              </div>
              <div className="order-1 md:order-2">
                <div className="bg-gray-300 rounded-lg h-80 flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
                  <div className="text-center text-gray-600">
                    <i className="fas fa-image text-6xl mb-4"></i>
                    <p>Hostel Room Image</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dining Section */}
          <div className="mb-16 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="bg-gray-300 rounded-lg h-80 flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
                  <div className="text-center text-gray-600">
                    <i className="fas fa-image text-6xl mb-4"></i>
                    <p>Dining Hall Image</p>
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-blue-800 mb-6">Dining & Nutrition</h2>
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <i className="fas fa-utensils text-blue-600 text-xl mt-1"></i>
                    <span className="text-gray-700">Spacious dining hall serving nutritious, hygienically prepared Indian meals</span>
                  </li>
                  <li className="flex gap-3">
                    <i className="fas fa-check-circle text-blue-600 text-xl mt-1"></i>
                    <span className="text-gray-700">Mandatory mess facility with charges included in hostel fee</span>
                  </li>
                  <li className="flex gap-3">
                    <i className="fas fa-star text-blue-600 text-xl mt-1"></i>
                    <span className="text-gray-700">High standards of food quality maintained at reasonable cost</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Medical Facilities */}
          <div className="mb-16 bg-blue-50 rounded-xl p-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="text-center mb-8">
              <i className="fas fa-hospital text-5xl text-blue-600 mb-4"></i>
              <h2 className="text-3xl font-bold text-blue-800 mb-4">Medical Facilities</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <i className="fas fa-heartbeat text-3xl text-red-500 mb-3"></i>
                <p className="text-gray-700">Access to advanced medical care through S.R. Hospital on campus</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <i className="fas fa-clock text-3xl text-green-500 mb-3"></i>
                <p className="text-gray-700">24×7 medical attention for emergencies and routine health concerns</p>
              </div>
            </div>
          </div>

          {/* Recreation Section */}
          <div className="mb-16 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-blue-800 mb-6">Recreation & Outdoor Facilities</h2>
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <i className="fas fa-tv text-blue-600 text-xl mt-1"></i>
                    <span className="text-gray-700">Recreation room with television and indoor games</span>
                  </li>
                  <li className="flex gap-3">
                    <i className="fas fa-running text-blue-600 text-xl mt-1"></i>
                    <span className="text-gray-700">Playground for Cricket, Volleyball, Throw Ball, Badminton, and Kho-Kho</span>
                  </li>
                  <li className="flex gap-3">
                    <i className="fas fa-walking text-blue-600 text-xl mt-1"></i>
                    <span className="text-gray-700">Morning and evening walks encouraged for fitness and well-being</span>
                  </li>
                </ul>
              </div>
              <div>
                <div className="bg-gray-300 rounded-lg h-80 flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
                  <div className="text-center text-gray-600">
                    <i className="fas fa-image text-6xl mb-4"></i>
                    <p>Recreation Area Image</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Other Facilities */}
          <div className="animate-slide-up" style={{ animationDelay: '0.5s' }}>
            <h2 className="text-3xl font-bold text-blue-800 mb-8 text-center">Other Facilities</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                <i className="fas fa-broom text-4xl text-blue-600 mb-4"></i>
                <h3 className="text-xl font-bold mb-2">Cleanliness</h3>
                <p className="text-gray-600">Maintained by assigned sweepers and peons</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                <i className="fas fa-shield-alt text-4xl text-blue-600 mb-4"></i>
                <h3 className="text-xl font-bold mb-2">Security</h3>
                <p className="text-gray-600">Round-the-clock professional security guards</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
                <i className="fas fa-users text-4xl text-blue-600 mb-4"></i>
                <h3 className="text-xl font-bold mb-2">Visitor's Lounge</h3>
                <p className="text-gray-600">Available at reception for approved relatives</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}
