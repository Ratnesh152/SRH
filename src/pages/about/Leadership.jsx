export default function Leadership() {
  const leaders = [
    {
      title: "CHAIRMAN'S MESSAGE",
      name: "Mr. Rajendra Prasad Chaudhary",
      designation: "CHAIRMAN, S.R. HOSPITAL & MEDICAL INSTITUTE",
      image: "/images/about/leadership/chairman.jpg",
      message: [
        "As I stand before you today, I am reminded of the immense responsibility we hold in shaping the future of healthcare. It's not just a profession; it's a calling—a journey of service and compassion.",
        "At S.R. Hospital and Medical Institute, we are dedicated to empowering the next generation of healthcare professionals with the knowledge, skills, and empathy needed to meet today's unprecedented health challenges.",
        "Our promise to you, the future nurses and leaders, is to provide an education grounded in excellence and holistic care.",
        "Becoming a healthcare professional requires discipline and commitment, but the rewards are immeasurable. The lives you touch and the communities you uplift will make your journey worthwhile.",
        "I invite you to embark on this noble path at S.R. Hospital & Medical Institute. Together, let us build a future where compassion shines bright and healthcare knows no boundaries. Welcome to the future of healthcare."
      ],
      motto: "Leadership is not about holding a position, but igniting a purpose in others."
    },
    {
      title: "FOUNDER'S MESSAGE",
      name: "Mrs. Sheela Chaudhary",
      designation: "FOUNDER, S.R. HOSPITAL & MEDICAL INSTITUTE",
      image: "/images/about/leadership/founder.jpg",
      message: [
        "Welcome to S.R. Hospital and Medical Institute, where our commitment to excellence in nursing education is central to our mission. As the founder, I am proud to share our vision of nurturing compassionate, skilled, and knowledgeable nursing professionals who will significantly impact the healthcare sector.",
        "When I founded S.R. Hospital & Medical Institute, my vision was not just to build an institution, but to nurture a sanctuary where compassion, service, and education come together. As a woman and a healthcare professional, I believe in empowering the next generation of healers—especially women—to rise with confidence, skill, and compassion. Here, we don't just teach science; we cultivate empathy, leadership, and lifelong commitment to care. Let us continue to uplift communities by shaping minds and healing hearts. Together, we build not just careers—but legacies of care."
      ],
      motto: "Encapsulates our dedication to developing skilled and compassionate nursing professionals."
    },
    {
      title: "DIRECTOR'S MESSAGE",
      name: "Mr. Ajay Pratap Chaudhary",
      designation: "DIRECTOR, S.R. HOSPITAL & MEDICAL INSTITUTE",
      image: "/images/about/leadership/director.jpg",
      message: [
        "Welcome to S.R. Hospital and Medical Institute! As the Director, I am excited to guide you on this transformative journey in nursing education. Our institute is committed to shaping the next generation of nursing professionals who are not only skilled but also compassionate and dedicated to patient care.",
        "At S.R. Hospital and Medical Institute, we offer a dynamic curriculum that combines theoretical knowledge with hands-on experience. Our experienced faculty members are passionate about teaching and mentoring students, ensuring they are well-prepared for the challenges of the healthcare environment.",
        "We take pride in our state-of-the-art facilities and strong partnerships with leading healthcare organizations, which provide students with invaluable clinical exposure. Our supportive learning environment fosters personal and professional growth, encouraging students to excel in their studies and develop their unique nursing identities.",
        "As you embark on this exciting journey, remember that nursing is a noble profession that requires dedication, empathy, and resilience. Together, let us strive to make a positive impact on the lives of our patients and communities.",
        "I look forward to welcoming you to our institute and witnessing your growth as future leaders in nursing."
      ],
      motto: "Empowering future nurses through compassionate care and exceptional educational experiences."
    },
    {
      title: "PRINCIPAL'S MESSAGE",
      name: "Dr. Chetan S. Patali",
      designation: "PRINCIPAL, S.R. HOSPITAL & MEDICAL INSTITUTE",
      image: "/images/about/leadership/principal.jpg",
      message: [
        '"Where Healing Meets Learning."',
        "Welcome to S.R. Hospital & Medical Institute, where the art and science of healing come alive. Throughout my professional journey in nursing education, one guiding belief has remained constant: True education in healthcare does not end in the classroom — it begins there and extends into every life we touch.",
        "This belief has inspired every initiative and every milestone we've achieved at our institute. In a world that urgently needs compassionate healthcare professionals, we are dedicated to shaping individuals who blend clinical skills with empathy and knowledge with service. Our experienced faculty and integrated training model prepare students not just for qualifications but for impactful careers in diverse environments.",
        "This is more than a school; it's a sanctuary where dreams take shape and character is built. Join us to learn, serve, and lead in the noble journey of healing."
      ],
      motto: "Empowering minds, nurturing compassion – one nurse at a time."
    },
    {
      title: "VICE-PRINCIPAL'S MESSAGE",
      name: "Mr. Sumit Prajapati",
      designation: "VICE-PRINCIPAL, S.R. HOSPITAL & MEDICAL INSTITUTE",
      image: "/images/about/leadership/vice-principal.jpg",
      message: [
        "Discipline. Dedication. Dignity in Care.",
        "At S.R. Hospital & Medical Institute, we're dedicated to shaping responsible and compassionate healthcare professionals. As Vice Principal, I find immense joy in seeing our students evolve into confident caregivers, grounded in the core values of nursing and paramedical.",
        "Nursing and paramedical is more than a career; it's a calling that blends clinical expertise with emotional intelligence. Our curriculum strikes this balance through rigorous academics, real-world experience, and community engagement.",
        "We believe that the essence of a great nurse lies in consistency and commitment. Our team is devoted to mentoring students not just in skills but also in integrity and communication.",
        "Together, with the unwavering support of our Chairman and Principal, we create an inspiring environment where students thrive, prepared to meet the challenges of healthcare. Let's build a legacy of excellence, one student and one kind act at a time."
      ],
      motto: "Excellence in care begins with excellence in teaching."
    },
    {
      title: "ADMINISTRATIVE OFFICER",
      name: "Mr. Nitish Kumar",
      designation: "ADMINISTRATIVE OFFICER, S.R. HOSPITAL & MEDICAL INSTITUTE",
      image: "/images/about/leadership/admin.jpg",
      message: [
        "Welcome to S R Hospital & Medical Institute. We take pride in our commitment to excellence in nursing education, shaping future healthcare professionals with knowledge, skill, and compassion. Our mission is not just to educate but to inspire students to uphold the highest standards of patient care and service to humanity.",
        "At S.R. Hospital and Medical Institute, we strive to create an environment where learning is holistic, character-building is prioritized, and every student is empowered to make a meaningful impact in the healthcare sector. With dedicated faculty, state-of-the-art facilities, and a student-centric approach, we ensure that our graduates emerge as competent, ethical, and compassionate healthcare providers.",
        "Thank you for entrusting us with your academic journey. Together, let's build a healthier tomorrow."
      ],
      motto: "Efficiency and excellence in administration."
    }
  ]

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100">
      {leaders.map((leader, index) => (
        <section key={index} className="relative py-20 bg-white mb-12 overflow-hidden" style={{ 
          backgroundImage: 'linear-gradient(to bottom right, transparent 0%, transparent 95%, var(--primary-color) 95%), linear-gradient(to top left, transparent 0%, transparent 95%, var(--primary-color) 95%)',
          borderTop: index === 0 ? 'none' : '3px solid var(--primary-color)',
          borderBottom: '3px solid var(--primary-color)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
        }}>
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16 relative">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-8 opacity-10">
                <i className="fas fa-quote-left text-8xl" style={{ color: 'var(--primary-color)' }}></i>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 relative z-10" style={{ color: 'var(--primary-color)' }}>
                {leader.title}
              </h2>
              <div className="flex items-center justify-center gap-2">
                <div className="w-16 h-1" style={{ backgroundColor: 'var(--primary-color)' }}></div>
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'var(--accent-color)' }}></div>
                <div className="w-16 h-1" style={{ backgroundColor: 'var(--primary-color)' }}></div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="md:w-1/3">
                <div className="relative group">
                  <div className="absolute inset-0 rounded-xl opacity-50 blur-xl transition-all group-hover:opacity-75" style={{ backgroundColor: 'var(--primary-color)' }}></div>
                  <img 
                    src={leader.image} 
                    alt={leader.name}
                    className="relative w-full max-w-xs mx-auto rounded-xl shadow-2xl border-4 border-white transform transition-transform group-hover:scale-105"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.nextSibling.style.display = 'flex'
                    }}
                  />
                  <div className="hidden relative w-full max-w-xs mx-auto h-80 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl shadow-2xl items-center justify-center border-4 border-white">
                    <i className="fas fa-user text-8xl text-gray-400"></i>
                  </div>
                </div>
                <div className="text-center mt-6 p-4 bg-gradient-to-r from-transparent via-gray-50 to-transparent rounded-lg">
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{leader.name}</h3>
                  <div className="inline-block px-4 py-2 rounded-full text-xs font-bold text-white" style={{ backgroundColor: 'var(--primary-color)' }}>
                    {leader.designation}
                  </div>
                </div>
              </div>

              <div className="md:w-2/3">
                <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg border border-gray-100">
                  <div className="space-y-5 text-gray-700 text-justify leading-relaxed">
                    {leader.message.map((para, idx) => (
                      <p key={idx} className="relative pl-6">
                        <span className="absolute left-0 top-2 w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent-color)' }}></span>
                        {para}
                      </p>
                    ))}
                  </div>
                  
                  {leader.motto && (
                    <div className="mt-8 p-6 bg-white rounded-xl border-l-4 shadow-md relative overflow-hidden" style={{ borderColor: 'var(--primary-color)' }}>
                      <div className="absolute top-0 right-0 opacity-5">
                        <i className="fas fa-quote-right text-6xl" style={{ color: 'var(--primary-color)' }}></i>
                      </div>
                      <div className="flex items-start gap-3 relative z-10">
                        <i className="fas fa-lightbulb text-2xl mt-1" style={{ color: 'var(--accent-color)' }}></i>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--primary-color)' }}>Motto</p>
                          <p className="italic text-gray-800 text-lg font-medium">"{leader.motto}"</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}
