import { useState, useRef } from 'react'

export default function Appointment() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    department: '',
    message: ''
  })
  const [isListening, setIsListening] = useState(false)
  const recognitionRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Appointment booked:', formData)
    alert('Appointment request submitted successfully!')
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const toggleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice input is not supported in your browser')
      return
    }

    if (isListening) {
      recognitionRef.current?.stop()
      setIsListening(false)
    } else {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = true
      recognitionRef.current.interimResults = true

      recognitionRef.current.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map(result => result[0].transcript)
          .join('')
        setFormData(prev => ({ ...prev, message: transcript }))
      }

      recognitionRef.current.start()
      setIsListening(true)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-12 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="absolute bg-primary rounded-full blur-3xl" style={{ width: Math.random() * 200 + 100 + 'px', height: Math.random() * 200 + 100 + 'px', top: Math.random() * 100 + '%', left: Math.random() * 100 + '%', animation: `float ${Math.random() * 5 + 5}s ease-in-out infinite`, animationDelay: `${Math.random() * 3}s` }}></div>
        ))}
      </div>
      <div className="max-w-2xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce shadow-2xl">
            <i className="fas fa-calendar-check text-white text-4xl"></i>
          </div>
          <h1 className="text-5xl font-bold text-primary mb-4">Book an Appointment</h1>
          <p className="text-gray-600 text-lg">Schedule your visit for medical consultation and treatment</p>
        </div>

        <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl p-6 md:p-8 hover:shadow-3xl transition-all duration-500" style={{ transform: 'perspective(1000px) rotateX(1deg)', transformStyle: 'preserve-3d' }}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2"><i className="fas fa-user text-primary mr-2"></i>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-all hover:border-gray-300"
                  placeholder="Enter your name"
                />
              </div>

              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2"><i className="fas fa-phone text-primary mr-2"></i>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-all hover:border-gray-300"
                  placeholder="Enter your phone"
                />
              </div>

              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2"><i className="fas fa-hospital-user text-primary mr-2"></i>Department *</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-all hover:border-gray-300 appearance-none"
                >
                  <option value="">Select Department</option>
                  <option value="general">General Medicine</option>
                  <option value="cardiology">Cardiology</option>
                  <option value="orthopedics">Orthopedics</option>
                  <option value="pediatrics">Pediatrics</option>
                  <option value="gynecology">Gynecology</option>
                  <option value="emergency">Emergency</option>
                </select>
              </div>

              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2"><i className="fas fa-calendar text-primary mr-2"></i>Preferred Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-all hover:border-gray-300"
                />
              </div>

              <div className="relative md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2"><i className="fas fa-clock text-primary mr-2"></i>Preferred Time *</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-all hover:border-gray-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2"><i className="fas fa-comment-medical text-primary mr-2"></i>Message</label>
              <div className="relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 pr-12 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-all hover:border-gray-300"
                  placeholder="Describe your symptoms or reason for visit"
                ></textarea>
                <button
                  type="button"
                  onClick={toggleVoiceInput}
                  className={`absolute right-3 top-3 p-3 rounded-full transition-all shadow-lg ${
                    isListening ? 'bg-red-500 text-white animate-pulse scale-110' : 'bg-gradient-to-br from-primary to-accent text-white hover:scale-110'
                  }`}
                >
                  <i className="fas fa-microphone"></i>
                </button>
              </div>
              {isListening && <p className="text-red-500 text-sm mt-2 animate-pulse"><i className="fas fa-circle mr-2"></i>Listening...</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-accent text-white font-bold py-4 rounded-xl text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <i className="fas fa-paper-plane mr-2"></i>Submit Appointment Request
            </button>
          </form>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-lg text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform">
              <i className="fas fa-clock text-white text-2xl"></i>
            </div>
            <h3 className="font-bold text-lg mb-2">Working Hours</h3>
            <p className="text-sm text-gray-600">Mon - Sat: 9:00 AM - 8:00 PM</p>
          </div>
          <div className="bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-lg text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform">
              <i className="fas fa-phone text-white text-2xl"></i>
            </div>
            <h3 className="font-bold text-lg mb-2">Call Us</h3>
            <p className="text-sm text-gray-600 font-semibold">+91 6203959883</p>
          </div>
          <div className="bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-lg text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform">
              <i className="fas fa-envelope text-white text-2xl"></i>
            </div>
            <h3 className="font-bold text-lg mb-2">Email Us</h3>
            <p className="text-sm text-gray-600">info@srhnursing.in</p>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  )
}
