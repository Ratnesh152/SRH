import { useState } from 'react'

export default function Result() {
  const [formData, setFormData] = useState({ rollNumber: '', dob: '' })



  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Result check:', formData)
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="section-header">
          <h2>Examination Results</h2>
          <p>Check your examination results online</p>
        </div>

        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-primary to-accent text-white p-8 rounded-lg shadow-lg mb-12">
          <div className="max-w-3xl mx-auto text-center">
            <i className="fas fa-graduation-cap text-6xl mb-4"></i>
            <h3 className="text-3xl font-bold mb-4">View Your Results</h3>
            <p className="text-lg opacity-90">Enter your details below to check your examination results instantly</p>
          </div>
        </div>

        {/* Result Checker Form */}
        <div className="max-w-xl mx-auto mb-12">
          <div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold mb-6 text-primary">Check Your Result</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    <i className="fas fa-id-card mr-2 text-primary"></i>Roll Number
                    <input
                      type="text"
                      id="rollNumber"
                      value={formData.rollNumber}
                      onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                      placeholder="Enter your roll number"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    <i className="fas fa-birthday-cake mr-2 text-primary"></i>Date of Birth
                    <input
                      type="date"
                      id="dob"
                      value={formData.dob}
                      onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                  </label>
                </div>

                <button type="submit" className="w-full bg-primary text-white py-4 rounded-lg font-bold text-lg hover:bg-secondary transition">
                  <i className="fas fa-search mr-2"></i>
                  Check Result
                </button>
              </form>

              {/* Instructions */}
              <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-bold mb-3 text-blue-800">
                  <i className="fas fa-info-circle mr-2"></i>Instructions
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <i className="fas fa-check text-blue-600 mt-1"></i>
                    <span>Enter your correct roll number as mentioned in your admit card</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="fas fa-check text-blue-600 mt-1"></i>
                    <span>Date of birth should match with your admission records</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="fas fa-check text-blue-600 mt-1"></i>
                    <span>Results are available only after official declaration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="fas fa-check text-blue-600 mt-1"></i>
                    <span>Download and save your result for future reference</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
          <div className="flex items-start gap-3">
            <i className="fas fa-exclamation-triangle text-yellow-600 text-2xl mt-1"></i>
            <div>
              <h4 className="font-bold text-yellow-800 mb-2">Important Notice</h4>
              <p className="text-sm text-gray-700 mb-2">
                Results displayed on this portal are for immediate reference only. Original mark sheets will be issued by the examination department after verification.
              </p>
              <p className="text-sm text-gray-700">
                In case of any discrepancy, please contact the examination cell within 7 days of result declaration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
