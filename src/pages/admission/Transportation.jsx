import { useState } from 'react';

export default function Transportation() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', category: 'student' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Transportation request submitted successfully!');
    setShowForm(false);
    setFormData({ name: '', phone: '', category: 'student' });
  };

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-tl from-primary to-accent text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full animate-ping"></div>
          <div className="absolute top-20 right-20 w-24 h-24 border-4 border-white rotate-45 animate-spin" style={{animationDuration: '8s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-40 h-40 border-4 border-white rounded-full animate-pulse"></div>
          <div className="absolute top-1/3 right-1/3 w-28 h-28 border-4 border-white rotate-12 animate-bounce"></div>
          <div className="absolute bottom-10 right-10 w-36 h-36 border-4 border-white rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6 leading-tight">Transportation Facility</h1>
              <p className="text-xl mb-8 opacity-90">Safe and convenient transport facilities for students, staff & faculty</p>
              <div className="flex gap-4">
                <button onClick={() => setShowForm(true)} className="bg-white text-primary px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all shadow-lg">
                  <i className="fas fa-bus mr-2"></i>Request Transportation
                </button>
                <a href="/contact" className="bg-accent text-white px-8 py-4 rounded-lg font-bold hover:bg-accent/90 transition-all shadow-lg">
                  <i className="fas fa-phone mr-2"></i>Contact Us
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="bg-gray-300 rounded-lg w-full h-80 flex items-center justify-center shadow-2xl">
                <div className="text-center text-gray-600">
                  <i className="fas fa-bus text-6xl mb-4"></i>
                  <p>Bus Image</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-lg text-gray-700 max-w-4xl mx-auto">
              S.R hospital And Medical Institute, Sehmo-Desiya, Basti U.P has made secure and safe arrangement of transport facility for students, staff & faculty. The transport facility is available from all the surrounding areas around the college.
            </p>
          </div>

          {/* Timing Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center">
                  <i className="fas fa-clock text-3xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">Arrival Time</h3>
                  <p className="text-green-600 font-semibold">Morning Schedule</p>
                </div>
              </div>
              <p className="text-gray-700 text-lg">All buses reach the campus by <strong>8:45 AM</strong> (Approximately)</p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center">
                  <i className="fas fa-clock text-3xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">Departure Time</h3>
                  <p className="text-orange-600 font-semibold">Evening Schedule</p>
                </div>
              </div>
              <p className="text-gray-700 text-lg">Buses leave the campus by <strong>4:10 PM</strong> (Approximately) or as per scheduled activities</p>
            </div>
          </div>

          {/* Features Section */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-bus text-4xl text-primary"></i>
              </div>
              <h3 className="text-xl font-bold text-center mb-3">Regular Bus Routes</h3>
              <p className="text-gray-600 text-center">Covering all major areas around the college</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-shield-alt text-4xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-bold text-center mb-3">Safe & Secure</h3>
              <p className="text-gray-600 text-center">GPS enabled vehicles with trained drivers</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
              <div className="bg-accent/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-map-marked-alt text-4xl text-accent"></i>
              </div>
              <h3 className="text-xl font-bold text-center mb-3">Wide Coverage</h3>
              <p className="text-gray-600 text-center">Transport from all surrounding areas</p>
            </div>
          </div>
        </div>
      </section>

      {/* Allotment Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Allotment of Transport Facility</h2>
            <p className="text-xl text-gray-600">Important guidelines for bus allocation</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            <div>
              <div className="bg-gray-300 rounded-lg h-96 flex items-center justify-center shadow-lg">
                <div className="text-center text-gray-600">
                  <i className="fas fa-image text-6xl mb-4"></i>
                  <p>Bus Interior Image</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="bg-primary w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-route text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Route Selection</h3>
                  <p className="text-gray-600">Students will only be able to select from the available alternatives for their bus route number.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="bg-primary w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-chair text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Seat Assignment</h3>
                  <p className="text-gray-600">Seat assignments will be made based on the availability of seats on the bus.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="bg-primary w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-laptop text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Online Allocation</h3>
                  <p className="text-gray-600">Online bus seat assignments will occur for every session, provided that any outstanding balances are paid.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="bg-red-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-ban text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">No Self Route Change</h3>
                  <p className="text-gray-600">Students are not permitted to change their own bus routes. Those who fail to comply will face serious disciplinary action.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="bg-green-500 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-id-card text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Bus Pass Issuance</h3>
                  <p className="text-gray-600">Upon submitting a route allocation letter, along with confirmation that parents/guardians have completed the necessary forms, students will receive a bus pass (identity card).</p>
                </div>
              </div>
            </div>
            <div>
              <div className="bg-gray-300 rounded-lg h-96 flex items-center justify-center shadow-lg">
                <div className="text-center text-gray-600">
                  <i className="fas fa-image text-6xl mb-4"></i>
                  <p>Bus Pass Image</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Distance Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Distance From Major Locations</h2>
            <p className="text-xl text-gray-600">Easy accessibility from nearby areas</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-center">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-map-marker-alt text-3xl text-primary"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">Basti Roadways</h3>
              <p className="text-4xl font-bold text-primary">25 Km</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-map-marker-alt text-3xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">Rudhauli</h3>
              <p className="text-4xl font-bold text-green-600">12 Km</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-center">
              <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-map-marker-alt text-3xl text-orange-600"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">Bhanpur</h3>
              <p className="text-4xl font-bold text-orange-600">17 Km</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 text-center">
              <div className="bg-accent/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-map-marker-alt text-3xl text-accent"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">Saltauwa</h3>
              <p className="text-4xl font-bold text-accent">5 Km</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <i className="fas fa-bus text-6xl mb-6"></i>
          <h2 className="text-4xl font-bold mb-6">Need Transport Facility?</h2>
          <p className="text-xl mb-8 opacity-90">Contact the transportation department for route allocation and bus pass</p>
          <a href="/contact" className="bg-white text-primary px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all inline-block">
            <i className="fas fa-phone mr-2"></i>Contact Us
          </a>
        </div>
      </section>

      {/* Modal Form */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800">Transportation Request</h3>
              <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-gray-700">
                <i className="fas fa-times text-2xl"></i>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Enter your name" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" placeholder="Enter your phone" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                  <option value="student">Student</option>
                  <option value="faculty">Faculty</option>
                  <option value="staff">Staff</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-lg font-bold hover:shadow-xl transition-all">
                <i className="fas fa-paper-plane mr-2"></i>Submit Request
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
