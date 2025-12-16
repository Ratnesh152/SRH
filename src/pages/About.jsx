import { Link } from 'react-router-dom'

export default function About() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="section-header">
          <h2>About Us</h2>
          <p>Learn more about our institution</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/about/institute" className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
            <div className="w-16 h-16 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: 'var(--primary-color)' }}>
              <i className="fas fa-building text-white text-2xl"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">The Institute</h3>
            <p className="text-gray-600">Our history, milestones, and affiliations</p>
          </Link>

          <Link to="/about/vision" className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
            <div className="w-16 h-16 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: 'var(--secondary-color)' }}>
              <i className="fas fa-eye text-white text-2xl"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Vision & Mission</h3>
            <p className="text-gray-600">Our goals and values</p>
          </Link>

          <Link to="/about/leadership" className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
            <div className="w-16 h-16 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: 'var(--secondary-color)' }}>
              <i className="fas fa-users text-white text-2xl"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Leadership</h3>
            <p className="text-gray-600">Meet our management team</p>
          </Link>

          <Link to="/anti-ragging" className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
            <div className="w-16 h-16 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: 'var(--primary-color)' }}>
              <i className="fas fa-shield-alt text-white text-2xl"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Anti-Ragging</h3>
            <p className="text-gray-600">Our commitment to student safety</p>
          </Link>
        </div>
      </div>
    </section>
  )
}
