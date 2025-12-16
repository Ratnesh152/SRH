export default function AntiRagging() {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-tl from-primary to-accent text-white py-20 overflow-hidden">
        {/* Geometric Background Animation */}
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
              <h1 className="text-5xl font-bold mb-6 leading-tight">Ragging Free Campus</h1>
              <p className="text-xl mb-8 opacity-90">A safe, respectful environment for all students</p>
              <div className="flex gap-4">
                <a href="tel:18001805522" className="bg-white text-primary px-8 py-4 rounded-lg font-bold hover:bg-gray-50 transition-all shadow-lg">
                  <i className="fas fa-phone-alt mr-2"></i>Emergency Helpline
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              <img src="/images/about/noragging.png" alt="No Ragging" className="w-full max-w-md drop-shadow-2xl animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 -mt-20">
            <div className="bg-white p-8 rounded-2xl shadow-2xl border-t-4 border-primary hover:border-accent transition-all duration-500">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary/10 p-4 rounded-full">
                  <i className="fas fa-phone-volume text-3xl text-primary"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">24x7 Helpline</h3>
                  <p className="text-gray-600">Always available for you</p>
                </div>
              </div>
              <p className="text-4xl font-bold text-primary mb-2">1800-180-5522</p>
              <p className="text-gray-600">Toll-free national helpline</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-2xl border-t-4 border-primary hover:border-secondary transition-all duration-500">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-primary/10 p-4 rounded-full">
                  <i className="fas fa-envelope text-3xl text-primary"></i>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">Email Support</h3>
                  <p className="text-gray-600">Report anonymously</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-primary mb-2">helpline@antiragging.in</p>
              <p className="text-gray-600">Confidential reporting</p>
            </div>
          </div>
        </div>
      </section>

      {/* What is Ragging */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">What Constitutes Ragging?</h2>
            <p className="text-xl text-gray-600">Any act that violates dignity and rights of students</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: 'fa-user-slash', title: 'Physical Abuse', desc: 'Any form of physical harm or assault' },
              { icon: 'fa-comment-slash', title: 'Verbal Abuse', desc: 'Teasing, insulting, or threatening language' },
              { icon: 'fa-brain', title: 'Mental Harassment', desc: 'Psychological pressure or intimidation' },
              { icon: 'fa-mobile-alt', title: 'Cyber Bullying', desc: 'Online harassment or abuse' },
              { icon: 'fa-money-bill-wave', title: 'Financial Extortion', desc: 'Demanding money or valuables' },
              { icon: 'fa-user-lock', title: 'Sexual Harassment', desc: 'Any unwelcome sexual behavior' }
            ].map((item, idx) => (
              <div key={idx} className="bg-primary/5 p-6 rounded-xl hover:shadow-lg hover:bg-primary/10 hover:scale-105 transition-all duration-300">
                <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <i className={`fas ${item.icon} text-2xl text-white`}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Punishments */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-primary to-secondary text-white p-12 rounded-2xl shadow-2xl">
            <h2 className="text-4xl font-bold mb-8 text-center">Consequences of Ragging</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { icon: 'fa-ban', text: 'Immediate Suspension' },
                { icon: 'fa-user-times', text: 'Expulsion from Institute' },
                { icon: 'fa-gavel', text: 'Legal Action' },
                { icon: 'fa-file-contract', text: 'Criminal Record' }
              ].map((item, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur p-6 rounded-xl text-center hover:bg-white/20 hover:scale-105 transition-all duration-300">
                  <i className={`fas ${item.icon} text-4xl mb-4`}></i>
                  <p className="font-semibold">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Anti-Ragging Committee */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-br from-white to-primary/5 p-12 rounded-2xl shadow-xl">
            <div className="text-center mb-8">
              <i className="fas fa-shield-alt text-6xl text-primary mb-4"></i>
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Anti-Ragging Committee</h2>
              <p className="text-xl text-gray-600">Dedicated to ensuring your safety and well-being</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-primary/20 hover:scale-110 transition-all duration-300">
                  <i className="fas fa-eye text-3xl text-primary"></i>
                </div>
                <h3 className="text-xl font-bold mb-2">24/7 Monitoring</h3>
                <p className="text-gray-600">Continuous surveillance of campus activities</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-primary/20 hover:scale-110 transition-all duration-300">
                  <i className="fas fa-user-secret text-3xl text-primary"></i>
                </div>
                <h3 className="text-xl font-bold mb-2">Anonymous Reporting</h3>
                <p className="text-gray-600">Report incidents without revealing identity</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-primary/20 hover:scale-110 transition-all duration-300">
                  <i className="fas fa-bolt text-3xl text-primary"></i>
                </div>
                <h3 className="text-xl font-bold mb-2">Swift Action</h3>
                <p className="text-gray-600">Immediate response to all complaints</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Documents Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Policy Documents</h2>
            <p className="text-xl text-gray-600">Download our comprehensive policy documents</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all">
              <i className="fas fa-file-alt text-5xl text-primary mb-4"></i>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Anti-Ragging Policy</h3>
              <p className="text-gray-600 mb-6">Complete anti-ragging guidelines and procedures</p>
              <a href="/documents/anti-ragging-policy.html" target="_blank" rel="noopener noreferrer" className="bg-primary text-white px-8 py-4 rounded-lg font-bold hover:bg-secondary transition-all inline-block">
                <i className="fas fa-download mr-2"></i>View Document
              </a>
            </div>
            <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all">
              <i className="fas fa-file-alt text-5xl text-primary mb-4"></i>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Grievance Redressal Policy</h3>
              <p className="text-gray-600 mb-6">Student grievance redressal procedures</p>
              <a href="/documents/student-grievance-policy.html" target="_blank" rel="noopener noreferrer" className="bg-primary text-white px-8 py-4 rounded-lg font-bold hover:bg-secondary transition-all inline-block">
                <i className="fas fa-download mr-2"></i>View Document
              </a>
            </div>
            <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all">
              <i className="fas fa-file-alt text-5xl text-primary mb-4"></i>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Sexual Harassment Policy</h3>
              <p className="text-gray-600 mb-6">POSH Act compliance and safety guidelines</p>
              <a href="/documents/sexual-harassment-policy.html" target="_blank" rel="noopener noreferrer" className="bg-primary text-white px-8 py-4 rounded-lg font-bold hover:bg-secondary transition-all inline-block">
                <i className="fas fa-download mr-2"></i>View Document
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-primary to-accent text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Speak Up. Stay Safe.</h2>
          <p className="text-xl mb-8 opacity-90">Your voice matters. Report any incident of ragging immediately.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:18001805522" className="bg-white text-primary px-8 py-4 rounded-lg font-bold hover:bg-gray-50 hover:scale-105 transition-all duration-300">
              <i className="fas fa-phone mr-2"></i>Call Helpline
            </a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=helpline@antiragging.in" target="_blank" rel="noopener noreferrer" className="bg-secondary text-white px-8 py-4 rounded-lg font-bold hover:bg-secondary/90 transition-all">
              <i className="fas fa-envelope mr-2"></i>Email Report
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
