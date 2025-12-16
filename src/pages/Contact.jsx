import { useState } from 'react'
import { API_URL } from '../config'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      if (res.ok) {
        alert('Message sent successfully!')
        setFormData({ name: '', email: '', phone: '', message: '' })
      } else {
        alert('Failed to send message')
      }
    } catch (error) {
      alert('Error sending message')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="bg-gradient-to-r from-accent to-primary-600 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full animate-[spin_20s_linear_infinite]"></div>
          <div className="hidden  md:block absolute top-20 right-20 w-24 h-24 border-4 border-white rotate-45 animate-[spin_15s_linear_infinite_reverse]"></div>
          <div className="absolute bottom-10 left-1/4 w-40 h-40 border-4 border-white rounded-full animate-[spin_25s_linear_infinite]"></div>
          <div className="hidden  md:block absolute bottom-20 right-1/3 w-28 h-28 border-4 border-white rotate-45 animate-[spin_18s_linear_infinite_reverse]"></div>
          <div className="absolute top-1/2 left-1/2 w-36 h-36 border-4 border-white rounded-full animate-[spin_22s_linear_infinite]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl font-bold mb-4">Get In Touch</h1>
          <p className="text-xl text-blue-100">We're here to help and answer any question you might have</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-12">
        <div className="grid lg:grid-cols-3 gap-6 mb-16">
          <div className="bg-white rounded-2xl mt-20 shadow-xl p-8 text-center transform hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <i className="fas fa-map-marker-alt text-white text-2xl"></i>
            </div>
            <h3 className="font-bold text-xl mb-2 text-gray-800">Visit Us</h3>
            <p className="text-gray-600">S.R. Hospital & Medical Institute</p>
            <p className="text-gray-600">Sehmo Dasiya Basti U.P (272150)</p>
          </div>
          <div className="bg-white rounded-2xl mt-20 shadow-xl p-8 text-center transform hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <i className="fas fa-phone text-white text-2xl"></i>
            </div>
            <h3 className="font-bold text-xl mb-2 text-gray-800">Call Us</h3>
            <p className="text-gray-600">Main: <a href="tel:6203959883" className="hover:text-green-600 transition-colors">6203959883</a></p>
            <p className="text-gray-600">Office: <a href="tel:8006994833" className="hover:text-green-600 transition-colors">8006994833</a></p>
            <p className="text-gray-600">Admin: <a href="tel:8840669038" className="hover:text-green-600 transition-colors">8840669038</a></p>
          </div>
          <div className="bg-white rounded-2xl mt-20 shadow-xl p-8 text-center transform hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <i className="fas fa-envelope text-white text-2xl"></i>
            </div>
            <h3 className="font-bold text-xl mb-2 text-gray-800">Email Us</h3>
            <p className="text-gray-600 text-sm"><a href="mailto:srhnursingbasti@gmail.com" className="hover:text-purple-600 transition-colors">srhnursingbasti@gmail.com</a></p>
            <p className="text-gray-600 text-sm"><a href="mailto:info@srhnursing.in" className="hover:text-purple-600 transition-colors">info@srhnursing.in</a></p>
            <p className="text-gray-600 text-sm"><a href="mailto:principal@srhnursing.in" className="hover:text-purple-600 transition-colors">principal@srhnursing.in</a></p>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 pb-16">
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <div className="relative">
                  <i className="fas fa-user absolute left-4 top-4 text-gray-400"></i>
                  <input type="text" placeholder="John Doe" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-colors" required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <div className="relative">
                  <i className="fas fa-envelope absolute left-4 top-4 text-gray-400"></i>
                  <input type="email" placeholder="john@example.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <div className="relative">
                  <i className="fas fa-phone absolute left-4 top-4 text-gray-400"></i>
                  <input type="tel" placeholder="+91 XXXXXXXXXX" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-colors" required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Message</label>
                <textarea placeholder="Tell us how we can help you..." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows="5" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary transition-colors resize-none" required></textarea>
              </div>
              <button type="submit" className="w-full bg-gradient-to-r from-primary to-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
                <i className="fas fa-paper-plane mr-2"></i>Send Message
              </button>
            </form>
          </div>

          <div className="lg:col-span-3 space-y-8">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Location</h2>
              <div className="rounded-xl overflow-hidden h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4814.701209252637!2d82.73658784611564!3d26.952113428028895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3990d29ab6c40e35%3A0x4bb6437aa0ab3b31!2sS.%20R.%20Hospital%20%26%20Medical%20Institute!5e1!3m2!1sen!2sin!4v1764254418238!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""

                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary to-accent-600 rounded-2xl shadow-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Office Hours</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Monday - Friday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Saturday</span>
                  <span>9:00 AM - 2:00 PM</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
          <h2 className="text-3xl font-bold mb-2 text-gray-800 text-center">Distance From Major Locations</h2>
          <p className="text-gray-600 text-center mb-8">Easy accessibility from nearby areas</p>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { location: 'Basti Roadways', distance: '25 Km', icon: 'fa-map-pin' },
              { location: 'Rudhauli', distance: '12 Km', icon: 'fa-map-pin' },
              { location: 'Bhanpur', distance: '17 Km', icon: 'fa-map-pin' },
              { location: 'Saltauwa', distance: '5 Km', icon: 'fa-map-pin' }
            ].map((item, i) => (
              <div key={i} className="text-center p-6 bg-gradient-to-br from-blue-50 to-white rounded-xl border-2 border-blue-100 hover:border-primary transition-all">
                <i className={`fas ${item.icon} text-3xl text-primary mb-3`}></i>
                <h4 className="font-bold text-lg text-gray-800 mb-1">{item.location}</h4>
                <p className="text-2xl font-bold text-primary">{item.distance}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
