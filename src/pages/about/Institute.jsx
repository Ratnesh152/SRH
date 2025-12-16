export default function Institute() {
  return (
    <section className="py-8 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="section-header">
          <h2>About the Institute</h2>
          <p>Excellence in nursing education since 2017</p>
        </div>

        {/* SECTION 1: BRIEF HISTORY/BACKGROUND */}
        <div className="mb-12 md:mb-16">
          <div className="flex items-center gap-3 mb-6 md:mb-8">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-lg flex items-center justify-center">
              <i className="fas fa-history text-white text-lg md:text-xl"></i>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800">Brief History / Background</h3>
          </div>
          <div className="space-y-6 md:space-y-8">
            <div className="grid md:grid-cols-2 gap-6 md:gap-8">
              <div className="bg-gradient-to-br from-white to-primary/5 p-6 md:p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow">
                <p className="text-gray-700 leading-relaxed mb-3 md:mb-4 text-sm md:text-base">
                  S.R. Hospital &amp; Medical Institute was founded in 2017 in the heart of Sehmo, Dasiya, Basti, with a clear mission — to bridge the gap between the growing demand for quality healthcare and the need for professionally trained, compassionate caregivers in Eastern Uttar Pradesh.
                </p>
                <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                  What began as a modest 100-bed hospital delivering comprehensive healthcare services has evolved into a modern medical and educational institution committed to excellence in both patient care and healthcare education.
                </p>
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg h-48 md:h-auto">
                <img src="/images/IMG-20200727-WA0015.jpg" alt="Hospital Building" className="w-full h-full object-cover" />
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-white via-secondary/5 to-accent/10 p-6 md:p-8 rounded-xl shadow-lg">
              <p className="text-gray-700 leading-relaxed mb-4 text-sm md:text-base">
                Inspired by the enduring legacy of Florence Nightingale, the institute blends modern medical training with deep-rooted values of compassion, integrity, and service. Our vision is not just to treat patients, but to prepare a generation of nurses and medical professionals who are leaders, advocates, and agents of change in their communities and beyond.
              </p>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                In July 2019, recognizing the critical need for skilled nursing and paramedical professionals, we established our College of Nursing. Offering courses like B.Sc. Nursing, General Nursing and Midwifery (G.N.M.), Auxiliary Nurse Midwife (A.N.M.), and Diploma in Optometry (D. Opto.) the college provides a nurturing academic environment with a strong emphasis on clinical training, ethics, and holistic care. With a focus on rural and semi-urban healthcare delivery, our programs are designed to empower students with the confidence, competence, and compassion to shape the future of healthcare.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 2: MILESTONES THAT DEFINE US */}
        <div className="mb-12 md:mb-16">
          <div className="flex items-center gap-3 mb-6 md:mb-8">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-secondary rounded-lg flex items-center justify-center">
              <i className="fas fa-flag-checkered text-white text-lg md:text-xl"></i>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800">Milestones That Define Us</h3>
          </div>
          <div className="bg-white p-4 md:p-8 rounded-xl shadow-lg overflow-x-auto">
            <div className="min-w-max">
              <div className="flex items-center mb-4">
                <div className="text-white px-4 py-2 font-bold text-xs md:text-sm clip-arrow-right" style={{backgroundColor: 'var(--primary-color)'}}>2015</div>
                <div className="text-white px-4 py-4 ml-[-8px] w-36 md:w-48 text-center text-xs md:text-sm clip-arrow-both" style={{backgroundColor: 'var(--primary-color-90)'}}>Foundation of S.R. Hospital</div>
                <div className="text-white px-4 py-2 ml-[-2px] font-bold text-xs md:text-sm clip-arrow-both" style={{backgroundColor: 'var(--secondary-color)'}}>2017</div>
                <div className="text-white px-4 py-4 ml-[-8px] w-36 md:w-48 text-center text-xs md:text-sm clip-arrow-both" style={{backgroundColor: 'var(--secondary-color-90)'}}>Nursing Programs Launch</div>
                <div className="text-white px-4 py-2 ml-[-2px] font-bold text-xs md:text-sm clip-arrow-both" style={{backgroundColor: 'var(--accent-color)'}}>2019</div>
                <div className="text-white px-4 py-4 ml-[-8px] w-36 md:w-48 text-center text-xs md:text-sm clip-arrow-both" style={{backgroundColor: 'var(--accent-color-90)'}}>B.Sc. Nursing</div>
              </div>
              <div className="flex justify-end pr-8 md:pr-12">
                <div className="w-16 h-16 md:w-20 md:h-20 border-4 rounded-full border-l-0 border-t-0" style={{borderColor: 'var(--accent-color)'}}></div>
              </div>
              <div className="flex items-center flex-row-reverse mb-4">
                <div className="text-white px-4 py-2 font-bold text-xs md:text-sm clip-arrow-left" style={{backgroundColor: 'var(--accent-color)'}}>2021</div>
                <div className="text-white px-4 py-4 mr-[-8px] w-36 md:w-48 text-center text-xs md:text-sm clip-arrow-both-rev" style={{backgroundColor: 'var(--accent-color-90)'}}>Advanced Labs</div>
                <div className="text-white px-4 py-2 mr-[-2px] font-bold text-xs md:text-sm clip-arrow-both-rev" style={{backgroundColor: 'var(--secondary-color)'}}>2022</div>
                <div className="text-white px-4 py-4 mr-[-8px] w-36 md:w-48 text-center text-xs md:text-sm clip-arrow-both-rev" style={{backgroundColor: 'var(--secondary-color-90)'}}>QCI Recognition</div>
                <div className="text-white px-4 py-2 mr-[-2px] font-bold text-xs md:text-sm clip-arrow-both-rev" style={{backgroundColor: 'var(--primary-color)'}}>2023</div>
                <div className="text-white px-4 py-4 mr-[-8px] w-36 md:w-48 text-center text-xs md:text-sm clip-arrow-both-rev" style={{backgroundColor: 'var(--primary-color-90)'}}>Excellence Award</div>
              </div>
              <div className="flex justify-start pl-8 md:pl-12">
                <div className="w-16 h-16 md:w-20 md:h-20 border-4 rounded-full border-r-0 border-b-0" style={{borderColor: 'var(--primary-color)'}}></div>
              </div>
              <div className="flex items-center">
                <div className="text-white px-4 py-2 font-bold text-xs md:text-sm clip-arrow-right" style={{backgroundColor: 'var(--primary-color)'}}>2024</div>
                <div className="text-white px-4 py-4 ml-[-8px] w-48 md:w-64 text-xs md:text-sm clip-arrow-both" style={{background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))'}}>
                  <p> &ensp;&ensp;TNAI & SNAI Launch</p>
                  <p> &ensp;&ensp;100+ Placements</p>
                  <p> &ensp;&ensp;New Programs</p>
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* SECTION 3: INSTITUTIONAL GLIMPSES */}
        <div className="mb-12 md:mb-16">
          <div className="flex items-center gap-3 mb-6 md:mb-8">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-accent rounded-lg flex items-center justify-center">
              <i className="fas fa-images text-white text-lg md:text-xl"></i>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800">Institutional Glimpses</h3>
          </div>
          {/* Mobile: Horizontal Scroll */}
          <div className="md:hidden flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide" style={{perspective: '1000px'}}>
            <div className="flex-shrink-0 w-72 snap-center relative overflow-hidden rounded-lg shadow-2xl hover:shadow-3xl transition-all duration-500" style={{transform: 'rotateY(-5deg)', transformStyle: 'preserve-3d'}}>
              <img src="/images/IMG_4003.jpg" alt="Campus" className="w-full h-48 object-cover" />
            </div>
            <div className="flex-shrink-0 w-72 snap-center relative overflow-hidden rounded-lg shadow-2xl hover:shadow-3xl transition-all duration-500" style={{transform: 'rotateY(-5deg)', transformStyle: 'preserve-3d'}}>
              <img src="/images/IMG-20200727-WA0015.jpg" alt="Hospital" className="w-full h-48 object-cover" />
            </div>
            <div className="flex-shrink-0 w-72 snap-center relative overflow-hidden rounded-lg shadow-2xl hover:shadow-3xl transition-all duration-500" style={{transform: 'rotateY(-5deg)', transformStyle: 'preserve-3d'}}>
              <img src="/images/placeholder1.jpg" alt="Facility" className="w-full h-48 object-cover" />
            </div>
            <div className="flex-shrink-0 w-72 snap-center relative overflow-hidden rounded-lg shadow-2xl hover:shadow-3xl transition-all duration-500" style={{transform: 'rotateY(-5deg)', transformStyle: 'preserve-3d'}}>
              <img src="/images/placeholder2.jpg" alt="Lab" className="w-full h-48 object-cover" />
            </div>
            <div className="flex-shrink-0 w-72 snap-center relative overflow-hidden rounded-lg shadow-2xl hover:shadow-3xl transition-all duration-500" style={{transform: 'rotateY(-5deg)', transformStyle: 'preserve-3d'}}>
              <img src="/images/placeholder3.jpg" alt="Classroom" className="w-full h-48 object-cover" />
            </div>
            <div className="flex-shrink-0 w-72 snap-center relative overflow-hidden rounded-lg shadow-2xl hover:shadow-3xl transition-all duration-500" style={{transform: 'rotateY(-5deg)', transformStyle: 'preserve-3d'}}>
              <img src="/images/placeholder4.jpg" alt="Library" className="w-full h-48 object-cover" />
            </div>
            <div className="flex-shrink-0 w-72 snap-center relative overflow-hidden rounded-lg shadow-2xl hover:shadow-3xl transition-all duration-500" style={{transform: 'rotateY(-5deg)', transformStyle: 'preserve-3d'}}>
              <img src="/images/placeholder5.jpg" alt="Hostel" className="w-full h-48 object-cover" />
            </div>
          </div>
          {/* Desktop: Grid */}
          <div className="hidden md:grid grid-cols-4 gap-4" style={{perspective: '1500px'}}>
            <div className="col-span-2 row-span-2 relative overflow-hidden rounded-lg shadow-2xl group" style={{transformStyle: 'preserve-3d', transition: 'all 0.5s'}} onMouseEnter={(e) => e.currentTarget.style.transform = 'rotateY(5deg) rotateX(-5deg) scale(1.02)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'rotateY(0) rotateX(0) scale(1)'}>
              <img src="/images/IMG_4003.jpg" alt="Campus" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="relative overflow-hidden rounded-lg shadow-2xl group" style={{transformStyle: 'preserve-3d', transition: 'all 0.5s'}} onMouseEnter={(e) => e.currentTarget.style.transform = 'rotateY(5deg) rotateX(-5deg) scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'rotateY(0) rotateX(0) scale(1)'}>
              <img src="/images/IMG-20200727-WA0015.jpg" alt="Hospital" className="w-full h-48 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="relative overflow-hidden rounded-lg shadow-2xl group" style={{transformStyle: 'preserve-3d', transition: 'all 0.5s'}} onMouseEnter={(e) => e.currentTarget.style.transform = 'rotateY(5deg) rotateX(-5deg) scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'rotateY(0) rotateX(0) scale(1)'}>
              <img src="/images/placeholder1.jpg" alt="Facility" className="w-full h-48 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="relative overflow-hidden rounded-lg shadow-2xl group" style={{transformStyle: 'preserve-3d', transition: 'all 0.5s'}} onMouseEnter={(e) => e.currentTarget.style.transform = 'rotateY(5deg) rotateX(-5deg) scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'rotateY(0) rotateX(0) scale(1)'}>
              <img src="/images/placeholder2.jpg" alt="Lab" className="w-full h-48 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="relative overflow-hidden rounded-lg shadow-2xl group" style={{transformStyle: 'preserve-3d', transition: 'all 0.5s'}} onMouseEnter={(e) => e.currentTarget.style.transform = 'rotateY(5deg) rotateX(-5deg) scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'rotateY(0) rotateX(0) scale(1)'}>
              <img src="/images/placeholder3.jpg" alt="Classroom" className="w-full h-48 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="col-span-2 relative overflow-hidden rounded-lg shadow-2xl group" style={{transformStyle: 'preserve-3d', transition: 'all 0.5s'}} onMouseEnter={(e) => e.currentTarget.style.transform = 'rotateY(5deg) rotateX(-5deg) scale(1.02)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'rotateY(0) rotateX(0) scale(1)'}>
              <img src="/images/placeholder4.jpg" alt="Library" className="w-full h-64 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="relative overflow-hidden rounded-lg shadow-2xl group" style={{transformStyle: 'preserve-3d', transition: 'all 0.5s'}} onMouseEnter={(e) => e.currentTarget.style.transform = 'rotateY(5deg) rotateX(-5deg) scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'rotateY(0) rotateX(0) scale(1)'}>
              <img src="/images/placeholder5.jpg" alt="Hostel" className="w-full h-48 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </div>
        </div>

        {/* SECTION 4: AFFILIATION & RECOGNITION DETAILS */}
        <div>
          <div className="flex items-center gap-3 mb-6 md:mb-8">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-lg flex items-center justify-center">
              <i className="fas fa-certificate text-white text-lg md:text-xl"></i>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800">Affiliation &amp; Recognition Details</h3>
          </div>
          
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-6">
            <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-4">
              S.R. Hospital &amp; Medical Institute is proud to be affiliated with prestigious authorities and recognized by the leading regulatory bodies in nursing and healthcare education in India. We operate with full compliance, ensuring our students receive an education that is both nationally accredited and professionally valued.
            </p>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-6 mb-6 overflow-x-auto md:overflow-visible pb-4 md:pb-0 snap-x snap-mandatory md:snap-none scrollbar-thin scrollbar-thumb-primary scrollbar-track-gray-200">
            <div className="flex-shrink-0 w-80 md:w-auto snap-center bg-white p-6 rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-university text-white text-xl"></i>
              </div>
              <h4 className="text-lg font-bold text-gray-800 mb-3">Affiliated To:</h4>
              <ul className="space-y-2 text-sm md:text-base text-gray-700">
                <li className="flex items-start gap-2">
                  <i className="fas fa-check-circle text-primary mt-1 flex-shrink-0"></i>
                  <span>Uttar Pradesh State Medical Faculty (UPSMF), Lucknow – for G.N.M., A.N.M., and Diploma in Optometry</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="fas fa-check-circle text-primary mt-1 flex-shrink-0"></i>
                  <span>Atal Bihari Vajpayee Medical University (ABVMU), Lucknow – for B.Sc Nursing</span>
                </li>
              </ul>
            </div>

            <div className="flex-shrink-0 w-80 md:w-auto snap-center bg-white p-6 rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-award text-white text-xl"></i>
              </div>
              <h4 className="text-lg font-bold text-gray-800 mb-3">Recognized By:</h4>
              <ul className="space-y-2 text-sm md:text-base text-gray-700">
                <li className="flex items-start gap-2">
                  <i className="fas fa-check-circle text-secondary mt-1 flex-shrink-0"></i>
                  <span>Indian Nursing Council (INC), New Delhi</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="fas fa-check-circle text-secondary mt-1 flex-shrink-0"></i>
                  <span>U.P. Nurses and Midwives Council</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="fas fa-check-circle text-secondary mt-1 flex-shrink-0"></i>
                  <span>Directorate of Medical and Health Services, Government of Uttar Pradesh</span>
                </li>
              </ul>
            </div>

            <div className="flex-shrink-0 w-80 md:w-auto snap-center bg-white p-6 rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <i className="fas fa-stamp text-white text-xl"></i>
              </div>
              <h4 className="text-lg font-bold text-gray-800 mb-3">Approved By:</h4>
              <ul className="space-y-2 text-sm md:text-base text-gray-700">
                <li className="flex items-start gap-2">
                  <i className="fas fa-check-circle text-accent mt-1 flex-shrink-0"></i>
                  <span>Uttar Pradesh Shasan Government, Government of India</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="fas fa-check-circle text-accent mt-1 flex-shrink-0"></i>
                  <span>Ministry of Health &amp; Family Welfare, Government of India</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="fas fa-check-circle text-accent mt-1 flex-shrink-0"></i>
                  <span>Relevant Paramedical Boards for Allied Health Sciences (Diploma in Optometry)</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-primary to-secondary text-white p-6 md:p-8 rounded-xl shadow-lg mb-6">
            <p className="text-sm md:text-base leading-relaxed mb-4">
              All academic programs are conducted as per the curriculum and regulations of their respective affiliating and regulatory bodies, ensuring rigorous standards and high employability for our graduates. As per the curriculum, students are completing their clinical posting, community postings and their related requirements.
            </p>
            <p className="text-sm md:text-base leading-relaxed">
              Our college is affiliated with Medical College, the district hospital, some private hospitals, CHCs, PHCs, CSCs, PSCs and psychiatric hospital Noor Manjil Lucknow, etc. Students are exposed to practical healthcare models &amp; community care through well-organized educational visits.
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
            <h4 className="text-xl font-bold text-gray-800 mb-6 text-center">Our Affiliating &amp; Regulatory Bodies</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex items-center justify-center p-4 bg-gray-50 rounded-lg hover:shadow-md transition-shadow">
                <img src="/images/logos/upsmf.png" alt="UPSMF" className="max-h-20 w-auto object-contain" />
              </div>
              <div className="flex items-center justify-center p-4 bg-gray-50 rounded-lg hover:shadow-md transition-shadow">
                <img src="/images/logos/abvmu.png" alt="ABVMU" className="max-h-20 w-auto object-contain" />
              </div>
              <div className="flex items-center justify-center p-4 bg-gray-50 rounded-lg hover:shadow-md transition-shadow">
                <img src="/images/logos/inc.png" alt="INC" className="max-h-20 w-auto object-contain" />
              </div>
              <div className="flex items-center justify-center p-4 bg-gray-50 rounded-lg hover:shadow-md transition-shadow">
                <img src="/images/logos/upnmc.png" alt="UP Nurses Council" className="max-h-20 w-auto object-contain" />
              </div>
              <div className="flex items-center justify-center p-4 bg-gray-50 rounded-lg hover:shadow-md transition-shadow">
                <img src="/images/logos/dmhs.png" alt="DMHS" className="max-h-20 w-auto object-contain" />
              </div>
              <div className="flex items-center justify-center p-4 bg-gray-50 rounded-lg hover:shadow-md transition-shadow">
                <img src="/images/logos/upgovt.png" alt="UP Government" className="max-h-20 w-auto object-contain" />
              </div>
              <div className="flex items-center justify-center p-4 bg-gray-50 rounded-lg hover:shadow-md transition-shadow">
                <img src="/images/logos/mohfw.png" alt="Ministry of Health" className="max-h-20 w-auto object-contain" />
              </div>
              <div className="flex items-center justify-center p-4 bg-gray-50 rounded-lg hover:shadow-md transition-shadow">
                <img src="/images/logos/qci.png" alt="QCI" className="max-h-20 w-auto object-contain" />
              </div>
            </div>
          </div>

          {/* CTA SECTION */}
          <div className="mt-12 bg-gradient-to-r from-primary via-secondary to-accent text-white p-8 md:p-12 rounded-xl shadow-2xl text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to Join Our Healthcare Family?</h3>
            <p className="text-base md:text-lg mb-6 max-w-3xl mx-auto">Take the first step towards a rewarding career in healthcare. Explore our courses and become part of our mission to serve humanity.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/courses" className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                View Courses
              </a>
              <a href="/contact" className="bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-lg font-bold hover:bg-white/30 transition-colors border-2 border-white">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
