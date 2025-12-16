import { useState, useEffect, useRef } from 'react'
import { API_URL } from '../../config'

export default function Placement() {
  const stats = [
    { value: 95, suffix: '%', label: 'Placement Rate' },
    { value: 50, suffix: '+', label: 'Hospital Partners' },
    { value: 300, suffix: '+', label: 'Students Placed' },
    { value: 3.5, prefix: '₹', suffix: 'L', label: 'Avg. Package', decimals: 1 }
  ]

  const Counter = ({ end, duration = 2000, suffix = '', prefix = '', decimals = 0 }) => {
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
        setCount(progress * end)
        if (progress < 1) {
          requestAnimationFrame(step)
        }
      }
      requestAnimationFrame(step)
    }, [isVisible, end, duration])

    return (
      <span ref={counterRef}>
        {prefix}{count.toFixed(decimals)}{suffix}
      </span>
    )
  }

  const recruiters = [
    { name: 'Dharamshila Narayana Super Multi-Speciality Hospital', logo: '/images/recruiters/dharamshila.jpg' },
    { name: 'Medanta Hospital', logo: '/images/recruiters/medanta.jpg' },
    { name: 'Max Super Speciality Hospital', logo: '/images/recruiters/max.jpg' },
    { name: 'Yasoda Super Speciality Hospital', logo: '/images/recruiters/yashoda.jpg' },
    { name: 'National Health Mission', logo: '/images/recruiters/nhm.jpg' },
    { name: 'Habib Hospital Mumbai', logo: '/images/recruiters/habibhospital.jpg' },
    { name: 'Ram Janki Hospital', logo: '/images/recruiters/ramjanki.jpg' },
    { name: 'Ayush Hospital', logo: '/images/recruiters/ayushhospital.jpg' },
    { name: '', logo: '/images/recruiters/manymore.jpg' },
  ]

  const process = [
    { step: '1', title: 'Career Counseling', desc: 'Individual guidance on career paths and opportunities' },
    { step: '2', title: 'Skill Development', desc: 'Workshops on communication, interview skills & resume building' },
    { step: '3', title: 'Campus Drives', desc: 'Regular recruitment drives by top healthcare institutions' },
    { step: '4', title: 'Job Placement', desc: 'Assistance in securing positions matching student profiles' }
  ]

  const [placements, setPlacements] = useState([])

  useEffect(() => {
    const fetchPlacements = async () => {
      try {
        const res = await fetch(`${API_URL}/placement`)
        if (res.ok) {
          const data = await res.json()
          setPlacements(data)
        }
      } catch (error) {
        console.error('Error fetching placements:', error)
      }
    }
    fetchPlacements()
  }, [])

  const oldPlacements = [
    { name: 'Jyoti Chaudhary', position: 'Nursing Officer', hospital: 'Medanta Hospital Lucknow', batch: 'G.N.M. 2019', photo: '/images/placements/student1.jpg' },
    { name: 'Muskan', position: 'Nursing Officer', hospital: 'Medanta Hospital Lucknow', batch: 'G.N.M. 2019', photo: '/images/placements/student2.jpg' },
    { name: 'Mahima Chaudhary', position: 'Nursing Officer', hospital: 'Medanta Hospital Lucknow', batch: 'G.N.M. 2019', photo: '/images/placements/student3.jpg' },
    { name: 'Akansha Upadhay', position: 'Nursing Officer', hospital: 'Medanta Hospital Lucknow', batch: 'G.N.M. 2019', photo: '/images/placements/student4.jpg' },
    { name: 'Anjali Gupta', position: 'Nursing Officer', hospital: 'Medanta Hospital Lucknow', batch: 'G.N.M. 2019', photo: '/images/placements/student5.jpg' },
    { name: 'Purnima', position: 'Nursing Officer', hospital: 'Dharamshila Narayana Super Multi-Speciality Hospital Delhi', batch: 'G.N.M. 2019', photo: '/images/placements/student6.jpg' },
    { name: 'Jyoti Kumari', position: 'Nursing Officer', hospital: 'Max Super Speciality Hospital', batch: 'G.N.M. 2019', photo: '/images/placements/student7.jpg' },
    { name: 'Shashi Chaudhary', position: 'Nursing Officer', hospital: 'Dharamshila Narayana Super Multi-Speciality Hospital Delhi', batch: 'G.N.M. 2021', photo: '/images/placements/student8.jpg' },
    { name: 'Anjali Chaudhary', position: 'Sr. ANM', hospital: 'Sub Centre Kathila Khas Saltawa', batch: 'A.N.M. 2019', photo: '/images/placements/student9.jpg' },
    { name: 'Vibha Mishra', position: 'Sr. ANM', hospital: 'Sub Centre Umara Khas', batch: 'A.N.M. 2019', photo: '/images/placements/student10.jpg' },
    { name: 'Shikha', position: 'Clinical Instructor', hospital: 'Yasoda Super Speciality Hospital Ghaziabad', batch: 'G.N.M. 2019', photo: '/images/placements/student11.jpg' },
    { name: 'Harshita Pandey', position: 'Nursing Officer', hospital: 'Dharamshila Narayana Super Multi-Speciality Hospital Delhi', batch: 'G.N.M. 2020', photo: '/images/placements/student12.jpg' }
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="section-header">
          <h2>Placement Cell</h2>
          <p>Empowering careers in healthcare with comprehensive placement support</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition">
              <div className="text-4xl font-bold text-primary mb-2">
                <Counter 
                  end={stat.value} 
                  suffix={stat.suffix} 
                  prefix={stat.prefix || ''}
                  decimals={stat.decimals || 0}
                />
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Overview */}
        <div className="bg-white p-8 rounded-lg shadow-md mb-12">
          <h3 className="text-2xl font-bold mb-4">About Our Placement Cell</h3>
          <p className="text-gray-600 mb-4">Our dedicated Placement Cell works tirelessly to bridge the gap between education and employment. We maintain strong relationships with leading healthcare institutions across India, ensuring our students have access to the best career opportunities.</p>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div className="border-l-4 border-primary pl-4">
              <h4 className="font-bold mb-2">Career Guidance</h4>
              <p className="text-gray-600 text-sm">Personalized counseling to help students choose the right career path</p>
            </div>
            <div className="border-l-4 border-accent pl-4">
              <h4 className="font-bold mb-2">Industry Connect</h4>
              <p className="text-gray-600 text-sm">Strong partnerships with 50+ hospitals and healthcare facilities</p>
            </div>
            <div className="border-l-4 border-primary pl-4">
              <h4 className="font-bold mb-2">Skill Enhancement</h4>
              <p className="text-gray-600 text-sm">Regular workshops and training programs for professional development</p>
            </div>
          </div>
        </div>

        {/* Placement Process */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6 text-center text-primary">Our Placement Process</h3>
          <div className="overflow-x-auto pb-4">
            <div className="flex md:grid md:grid-cols-4 gap-6 min-w-max md:min-w-0">
              {process.map((item, idx) => (
                <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition w-64 md:w-auto flex-shrink-0">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">{item.step}</div>
                  <h4 className="font-bold mb-2">{item.title}</h4>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Recruiters */}
        <div className="bg-white p-8 rounded-lg shadow-md mb-12">
          <h3 className="text-2xl font-bold mb-6 text-center text-primary">Our Top Recruiters</h3>
          <div className="overflow-x-auto pb-4">
            <div className="grid grid-cols-3 md:grid-cols-3 gap-6 min-w-max md:min-w-0">
              {recruiters.map((recruiter, idx) => (
                <div key={idx} className="border border-gray-200 p-6 rounded-lg flex flex-col items-center justify-center hover:border-primary hover:shadow-lg transition group w-48 md:w-auto">
                  <div className="h-20 w-full flex items-center justify-center mb-3">
                    <img 
                      src={recruiter.logo} 
                      alt={recruiter.name}
                      className="max-h-full max-w-full object-contain group-hover:grayscale-0 transition"
                      onError={(e) => {
                        e.target.style.display = 'none'
                        e.target.nextSibling.style.display = 'block'
                      }}
                    />
                    <div className="hidden text-center">
                      <i className="fas fa-hospital text-4xl text-gray-300 group-hover:text-primary transition"></i>
                    </div>
                  </div>
                  <p className="font-semibold text-gray-700 text-sm text-center">{recruiter.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Placements */}
        <div className="bg-white p-8 rounded-lg shadow-md mb-12">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-primary mb-2">OUR TOP PLACEMENTS</h3>
            <p className="text-2xl font-bold text-primary">CONGRATULATIONS TO BEST ALUMNI OF OUR COLLEGE</p>
          </div>
          <div className="overflow-x-auto pb-4">
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-6 min-w-max md:min-w-0">
            {placements.map((student, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="relative mb-3">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gray-200 group-hover:border-primary transition">
                    <img 
                      src={`${API_URL.replace('/api', '')}${student.photo}`}
                      alt={student.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23cbd5e0"%3E%3Cpath d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/%3E%3C/svg%3E'
                      }}
                    />
                  </div>
                </div>
                <h4 className="font-bold text-sm uppercase mb-1">{student.name}</h4>
                <p className="text-xs text-primary font-semibold mb-1">{student.position}</p>
                <p className="text-xs text-gray-600 leading-tight mb-1">{student.hospital}</p>
                <p className="text-xs font-semibold text-blue-600">{student.batch}</p>
              </div>
            ))}
          </div>
          </div>
        </div>

        {/* Services Offered */}
        <div className="bg-gradient-to-r from-primary to-accent text-white p-8 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold mb-6 text-center">What we teach!</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <i className="fas fa-check-circle text-2xl mt-1"></i>
              <div>
                <h4 className="font-bold mb-1">Resume Building</h4>
                <p className="text-sm opacity-90">Professional guidance on creating impactful resumes</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <i className="fas fa-check-circle text-2xl mt-1"></i>
              <div>
                <h4 className="font-bold mb-1">Mock Interviews</h4>
                <p className="text-sm opacity-90">Practice sessions with industry experts</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <i className="fas fa-check-circle text-2xl mt-1"></i>
              <div>
                <h4 className="font-bold mb-1">Soft Skills Training</h4>
                <p className="text-sm opacity-90">Communication and personality development workshops</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <i className="fas fa-check-circle text-2xl mt-1"></i>
              <div>
                <h4 className="font-bold mb-1">Job Alerts</h4>
                <p className="text-sm opacity-90">Regular updates on new opportunities</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <i className="fas fa-check-circle text-2xl mt-1"></i>
              <div>
                <h4 className="font-bold mb-1">Internship Programs</h4>
                <p className="text-sm opacity-90">Hands-on experience in partner hospitals</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <i className="fas fa-check-circle text-2xl mt-1"></i>
              <div>
                <h4 className="font-bold mb-1">Alumni Network</h4>
                <p className="text-sm opacity-90">Connect with successful alumni for mentorship</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
