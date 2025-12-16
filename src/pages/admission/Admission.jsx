import { useState } from 'react'
import { Link } from 'react-router-dom'
import { API_URL } from '../../config'

export default function Admission() {
  const [enquiryData, setEnquiryData] = useState({ name: '', phone: '' })

  const handleEnquirySubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch(`${API_URL}/admission-enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enquiryData)
      })
      if (res.ok) {
        alert('Enquiry submitted successfully! We will contact you soon.')
        setEnquiryData({ name: '', phone: '' })
      } else {
        alert('Failed to submit enquiry. Please try again.')
      }
    } catch (error) {
      alert('Error submitting enquiry. Please try again.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="bg-gradient-to-t from-primary to-accent-100 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[50px] border-b-white/20 animate-bounce" style={{animationDuration: '3s'}}></div>
          <div className="absolute top-20 right-20 w-16 h-16 bg-white/10 clip-hexagon animate-spin" style={{animationDuration: '8s'}}></div>
          <div className="absolute bottom-10 left-1/4 w-0 h-0 border-t-[40px] border-t-white/15 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent animate-pulse"></div>
          <div className="absolute top-1/2 right-10 w-20 h-20 border-4 border-white/10 rotate-45 animate-spin" style={{animationDuration: '6s'}}></div>
          <div className="absolute bottom-20 right-1/3 w-0 h-0 border-l-[25px] border-l-transparent border-r-[25px] border-r-transparent border-b-[40px] border-b-white/10 animate-bounce" style={{animationDuration: '4s'}}></div>
          <div className="absolute top-32 left-1/3 w-12 h-12 bg-white/10 rounded-full animate-ping" style={{animationDuration: '5s'}}></div>
          <div className="absolute bottom-32 left-16 w-16 h-16 border-4 border-white/15 rounded-lg rotate-12 animate-pulse" style={{animationDuration: '7s'}}></div>
          <div className="absolute top-16 right-1/4 w-0 h-0 border-b-[30px] border-b-transparent border-l-[50px] border-l-white/20 animate-spin" style={{animationDuration: '10s'}}></div>
          <div className="absolute bottom-16 right-16 w-14 h-14 bg-white/5 rotate-45 animate-bounce" style={{animationDuration: '4.5s'}}></div>
          <div className="absolute top-24 left-1/2 w-10 h-10 border-2 border-white/20 rounded-full animate-ping" style={{animationDuration: '6s'}}></div>
          <div className="absolute bottom-24 left-1/3 w-0 h-0 border-t-[35px] border-t-white/10 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent animate-pulse" style={{animationDuration: '5s'}}></div>
          <div className="absolute top-40 right-1/3 w-12 h-12 border-4 border-white/10 animate-spin" style={{animationDuration: '9s'}}></div>
          <div className="absolute bottom-40 right-1/4 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[35px] border-b-white/15 animate-bounce" style={{animationDuration: '3.5s'}}></div>
          <div className="absolute top-1/3 left-20 w-16 h-16 bg-white/5 rounded-full animate-pulse" style={{animationDuration: '8s'}}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl font-bold mb-4">Admission</h1>
          <p className="text-xl text-blue-100">Join S.R. Hospital & Medical Institute</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-12 pb-16">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-xl mt-20 p-8">
              <h3 className="text-3xl font-bold mb-6 text-gray-800">Admission Process</h3>
              <div className="space-y-6">
                <Link to="/courses" className="block bg-gradient-to-r from-blue-50 to-white p-6 rounded-xl border-l-4 border-primary hover:shadow-lg transition-all">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="fas fa-graduation-cap text-white text-xl"></i>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-xl mb-2 text-gray-800">Eligibility</h4>
                      <p className="text-primary text-sm font-semibold mt-2">View Courses <i className="fas fa-arrow-right ml-1"></i></p>
                    </div>
                  </div>
                </Link>
                <div className="bg-gradient-to-r from-purple-50 to-white p-6 rounded-xl border-l-4 border-accent">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="fas fa-file-alt text-white text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-2 text-gray-800">Documents Required</h4>
                      <p className="text-gray-600">Ask for details!!!</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-green-50 to-white p-6 rounded-xl border-l-4 border-green-500">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="fas fa-phone-alt text-white text-xl"></i>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-xl mb-3 text-gray-800">Contact Information</h4>
                      <div className="space-y-2">
                        <p className="text-gray-600 text-sm"><span className="font-semibold">Main:</span> <a href="tel:6203959883" className="hover:text-green-600 transition-colors">6203959883</a></p>
                        <p className="text-gray-600 text-sm"><span className="font-semibold">Office:</span> <a href="tel:8006994833" className="hover:text-green-600 transition-colors">8006994833</a></p>
                        <p className="text-gray-600 text-sm"><span className="font-semibold">Admin:</span> <a href="tel:8840669038" className="hover:text-green-600 transition-colors">8840669038</a></p>
                        <div className="pt-2 mt-2 border-t border-green-200">
                          <p className="text-gray-600 text-xs"><a href="mailto:srhnursingbasti@gmail.com" className="hover:text-green-600 transition-colors">srhnursingbasti@gmail.com</a></p>
                          <p className="text-gray-600 text-xs"><a href="mailto:info@srhnursing.in" className="hover:text-green-600 transition-colors">info@srhnursing.in</a></p>
                          <p className="text-gray-600 text-xs"><a href="mailto:principal@srhnursing.in" className="hover:text-green-600 transition-colors">principal@srhnursing.in</a></p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-primary to-accent-600 rounded-2xl shadow-2xl mt-20 p-8 text-white sticky top-4">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <i className="fas fa-clipboard-list text-primary text-3xl"></i>
                </div>
                <h3 className="text-2xl font-bold mb-2">Quick Enquiry</h3>
                <p className="text-blue-100 text-sm">Get instant admission information</p>
              </div>
              
              <form onSubmit={handleEnquirySubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-blue-100">Your Name</label>
                  <div className="relative">
                    <i className="fas fa-user absolute left-4 top-4 text-blue-300"></i>
                    <input 
                      type="text" 
                      placeholder="Enter your name" 
                      value={enquiryData.name} 
                      onChange={(e) => setEnquiryData({...enquiryData, name: e.target.value})} 
                      className="w-full pl-12 pr-4 py-3 bg-white/90 text-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-white transition-all" 
                      required 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-blue-100">Phone Number</label>
                  <div className="relative">
                    <i className="fas fa-phone absolute left-4 top-4 text-blue-300"></i>
                    <input 
                      type="tel" 
                      placeholder="Enter phone number" 
                      value={enquiryData.phone} 
                      onChange={(e) => setEnquiryData({...enquiryData, phone: e.target.value})} 
                      className="w-full pl-12 pr-4 py-3 bg-white/90 text-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-white transition-all" 
                      required 
                    />
                  </div>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-white text-primary py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  <i className="fas fa-paper-plane mr-2"></i>Submit Enquiry
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-blue-400">
                <p className="text-center text-sm text-blue-100">
                  <i className="fas fa-shield-alt mr-2"></i>
                  Your information is safe with us
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

<style jsx>{`
  .clip-hexagon {
    clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  }
`}</style>
