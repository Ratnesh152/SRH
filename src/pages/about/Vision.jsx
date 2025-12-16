import { useEffect, useRef } from 'react'

export default function Vision() {
  const missionRef = useRef(null)
  const visionRef = useRef(null)
  const valuesRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      const sections = [missionRef.current, visionRef.current, valuesRef.current]
      
      sections.forEach((section) => {
        if (section) {
          const rect = section.getBoundingClientRect()
          const windowHeight = window.innerHeight
          const sectionMiddle = rect.top + rect.height / 2
          const distanceFromCenter = (windowHeight / 2 - sectionMiddle) / windowHeight
          const rotation = distanceFromCenter * 5
          
          section.style.transform = `perspective(1000px) rotateY(${rotation}deg)`
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 min-h-screen relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 left-10 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-20 right-1/3 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      {/* Hero Banner */}
      <div className="relative text-white py-12 md:py-24 px-4 bg-cover bg-center overflow-hidden" style={{backgroundImage: 'url(/images/about/mission.png)'}}>
        <div className="absolute "></div>
        <div className="absolute "></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-block mb-6 px-6 py-2 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
            <span className="text-sm font-semibold tracking-wider">VISION & MISSION</span>
          </div>
          <h1 className="text-3xl md:text-7xl font-bold mb-4 md:mb-6 drop-shadow-2xl">OUR MISSION</h1>
          <div className="w-24 md:w-32 h-1 md:h-1.5 bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-4 md:mb-6"></div>
          <p className="text-base md:text-2xl font-light drop-shadow-lg">Building excellence in healthcare education and service</p>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="max-w-7xl mx-auto px-4 py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          {/* Mission */}
          <div ref={missionRef} className="md:col-span-2 bg-white rounded-3xl shadow-2xl p-10 transform hover:scale-[1.02] transition-all duration-300 border border-gray-100" style={{transformStyle: 'preserve-3d'}}>
            <div className="relative">
              <div className="absolute -top-16 left-1/2 transform -translate-x-1/2">
                <div className="w-28 h-28 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center shadow-2xl transform rotate-6 hover:rotate-0 transition-transform duration-300">
                  <i className="fas fa-bullseye text-white text-5xl"></i>
                </div>
              </div>
              <div className="pt-16">
                <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 mb-8 text-center">Mission</h2>
                <div className="space-y-5 text-gray-700 leading-relaxed text-justify">
                  <p className="text-lg">At S.R. Hospital & Medical Institute, we recognize the growing global need for highly skilled healthcare professionals—especially in the face of unprecedented challenges like the pandemic. We take immense pride in contributing to this demand by fostering excellence in nursing and paramedical education.</p>
                  <p className="text-lg">Indian nurses are globally acclaimed for their compassionate care and unwavering professionalism. It is our mission to uphold and strengthen this legacy.</p>
                  <p className="text-lg">Our educational philosophy is rooted in holistic care—an approach that goes beyond clinical treatment, embracing health promotion, disease prevention, and rehabilitation. We train our students to understand health in all its dimensions—rural or urban, institutional or community-based—and to treat every patient with respect, empathy, and dignity.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Vision */}
          <div ref={visionRef} className="md:col-span-2 bg-white rounded-3xl shadow-2xl p-10 transform hover:scale-[1.02] transition-all duration-300 border border-gray-100" style={{transformStyle: 'preserve-3d'}}>
            <div className="relative">
              <div className="absolute -top-16 left-1/2 transform -translate-x-1/2">
                <div className="w-28 h-28 bg-gradient-to-br from-cyan-600 to-blue-800 rounded-2xl flex items-center justify-center shadow-2xl transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                  <i className="fas fa-eye text-white text-5xl"></i>
                </div>
              </div>
              <div className="pt-16">
                <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600 mb-8 text-center">Vision</h2>
                <div className="space-y-5 text-gray-700 leading-relaxed text-justify">
                  <p className="text-lg">At S.R. Hospital & Medical Institute, our vision is to be a leading center of excellence in healthcare education. Our unwavering commitment is to shape future healthcare professionals who not only possess exceptional skills but also embody compassion and integrity, essential for addressing the ever-evolving demands of society and the medical landscape.</p>
                  <p className="text-lg">We are dedicated to transforming healthcare education by meticulously training nurses who are not only masters of technical knowledge and clinical skills but also champions of compassion, integrity, and professionalism. We envision a future where our graduates rise above the role of traditional healthcare providers; they will emerge as influential leaders, dedicated advocates, and dynamic catalysts for transformative change in global healthcare.</p>
                  <p className="text-lg">Our mission is to cultivate a generation of healthcare professionals who are equipped to meet challenges head-on, inspire others, and drive innovation within the industry. Together, we will shape a healthier future for communities around the world, making a lasting impact through our commitment to education and excellence.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div ref={valuesRef} className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl shadow-2xl p-12 text-white mb-12" style={{transformStyle: 'preserve-3d'}}>
          <div className="text-center mb-10">
            <div className="w-28 h-28 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl transform hover:scale-110 transition-transform duration-300">
              <i className="fas fa-gem text-white text-5xl"></i>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Core Values</h2>
            <p className="text-lg leading-relaxed max-w-4xl mx-auto text-white/90">At S.R. Hospital & Medical Institute, our foundation is built on a set of unwavering core values that guide every aspect of our teaching, patient care, and institutional culture. These values reflect who we are, what we believe in, and the kind of healthcare professionals we strive to nurture. They are not just principles on paper—they are a living part of our classrooms, wards, and communities.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl shadow-xl p-6 transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border-l-4 md:border-l-0 md:border-t-4 border-blue-600 flex md:block gap-4">
            <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow-lg md:mb-4">
              <i className="fas fa-heart text-white text-xl md:text-2xl"></i>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-3">Compassion</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">We believe compassion is the soul of nursing and paramedical. Our students are taught to approach every patient and peer with empathy, dignity, and respect. We care deeply for our patients, students, and community.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-6 transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border-l-4 md:border-l-0 md:border-t-4 border-cyan-600 flex md:block gap-4">
            <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 bg-gradient-to-br from-cyan-500 to-cyan-700 rounded-xl flex items-center justify-center shadow-lg md:mb-4">
              <i className="fas fa-shield-alt text-white text-xl md:text-2xl"></i>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-3">Integrity</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">Honesty and strong moral principles guide all that we do. We uphold the highest ethical standards in education, clinical practice, and personal conduct.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-6 transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border-l-4 md:border-l-0 md:border-t-4 border-purple-600 flex md:block gap-4">
            <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center shadow-lg md:mb-4">
              <i className="fas fa-star text-white text-xl md:text-2xl"></i>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-3">Excellence</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">We are committed to delivering top-tier healthcare education and clinical services. We strive for continual improvement and inspire our students to pursue lifelong learning and personal growth.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-6 transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border-l-4 md:border-l-0 md:border-t-4 border-green-600 flex md:block gap-4">
            <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 bg-gradient-to-br from-green-500 to-green-700 rounded-xl flex items-center justify-center shadow-lg md:mb-4">
              <i className="fas fa-lightbulb text-white text-xl md:text-2xl"></i>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-3">Innovation</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">In an ever-changing medical landscape, we embrace modern teaching methods, technologies, and evidence-based practices to enhance learning and patient care.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-6 transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border-l-4 md:border-l-0 md:border-t-4 border-orange-600 flex md:block gap-4">
            <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 bg-gradient-to-br from-orange-500 to-orange-700 rounded-xl flex items-center justify-center shadow-lg md:mb-4">
              <i className="fas fa-handshake text-white text-xl md:text-2xl"></i>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-3">Commitment</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">We are devoted to the development of every student, fostering their journey into becoming skilled, compassionate healthcare professionals who serve with purpose.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-6 transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border-l-4 md:border-l-0 md:border-t-4 border-pink-600 flex md:block gap-4">
            <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 bg-gradient-to-br from-pink-500 to-pink-700 rounded-xl flex items-center justify-center shadow-lg md:mb-4">
              <i className="fas fa-users text-white text-xl md:text-2xl"></i>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-3">Collaboration</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">We value teamwork, mutual respect, and interdisciplinary cooperation. We believe that progress is best achieved when minds and hearts work together.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-6 transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border-l-4 md:border-l-0 md:border-t-4 border-red-600 md:col-span-2 lg:col-span-3 flex md:block gap-4">
            <div className="w-14 h-14 md:w-16 md:h-16 flex-shrink-0 bg-gradient-to-br from-red-500 to-red-700 rounded-xl flex items-center justify-center shadow-lg md:mb-4 md:mx-auto">
              <i className="fas fa-user-md text-white text-xl md:text-2xl"></i>
            </div>
            <div className="md:text-center">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-3">Patient-Centered Care</h3>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base md:max-w-3xl md:mx-auto">At the heart of everything we do lies the commitment to provide comprehensive and holistic care that promotes wellness, prevents illness, and supports rehabilitation.</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl shadow-lg p-8 border-l-4 border-blue-600">
          <p className="text-gray-700 leading-relaxed text-center text-lg italic">These values are not just taught—they are lived. From academic corridors to clinical rounds, they shape the professionals we produce and the lives we touch.</p>
        </div>
      </div>
    </div>
  )
}
