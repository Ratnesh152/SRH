import { useParams, Link } from 'react-router-dom';

export default function CourseDetail() {
  const { courseId } = useParams();

  const courseData = {
    'bsc-nursing': {
      title: 'BACHELOR OF SCIENCE IN NURSING',
      short: 'B.SC. NURSING',
      duration: '4 Years (including internship)',
      eligibility: '10+2 with Physics, Chemistry, Biology & English (minimum 45% marks)',
      affiliation: 'Atal Bihari Vajpayee Medical University, Lucknow',
      recognition: 'Indian Nursing Council (INC), U.P. Nurses & Midwives Council',
      shortDescription: 'A comprehensive undergraduate program designed to equip students with the knowledge, skills, and attitudes required to provide professional nursing care.',
      description: 'B.Sc Nursing is a comprehensive undergraduate program designed to equip students with the knowledge, skills, and attitudes required to provide professional nursing care. The curriculum integrates both theory and clinical practice, focusing on anatomy, physiology, pharmacology, community health, medical-surgical nursing, psychiatric nursing, and child health. Emphasis is placed on evidence-based practice, ethical decision-making, and leadership in nursing.',
      jobProspects: 'After completion of the course he/she will be able to work in Government Hospitals, Private Multi-specialty Hospitals & Nursing Homes, Community Health Centers (CHC/PHC), Teaching roles in Nursing Colleges and Schools, Public Health Departments & NGOs, Polyclinics, Mission hospitals, Railways, industries, Opportunities abroad, Military Nursing Services and other institutions. Uttar Pradesh Public Service Commission (UPPSC) and State Staff Selection Boards conduct regular recruitment for B.Sc Nursing graduates. With government healthcare expanding, there is growing demand for trained nursing professionals.',
      feeStructure: {
        fees: [
          { sno: 1, detail: 'Tuition Fee', sem1: '40,000', sem2: '40,000', sem3: '40,000', sem4: '40,000', sem5: '40,000', sem6: '40,000', sem7: '40,000', sem8: '40,000' },
          { sno: 2, detail: 'Admission Fee', sem1: '10,000', sem2: '-', sem3: '-', sem4: '-', sem5: '-', sem6: '-', sem7: '-', sem8: '-' },
          { sno: 3, detail: 'Affiliation Fee', sem1: '5,000', sem2: '-', sem3: '5,000', sem4: '-', sem5: '5,000', sem6: '-', sem7: '5,000', sem8: '-' },
          { sno: 4, detail: 'Miscellaneous Charges', sem1: '-', sem2: '15,000', sem3: '10,000', sem4: '15,000', sem5: '10,000', sem6: '15,000', sem7: '10,000', sem8: '15,000' }
        ],
        totals: { sem1: '55,000', sem2: '55,000', sem3: '55,000', sem4: '55,000', sem5: '55,000', sem6: '55,000', sem7: '55,000', sem8: '55,000' },
        yearTotals: { year1: '1,10,000', year2: '1,10,000', year3: '1,10,000', year4: '1,10,000' },
        grandTotal: '4,40,000',
        note: [
          'Examination Fee: Students will be required to pay separately for each semester, as per the University\'s prescribed fee or notice.',
          'External Practical Examination and Clinical Posting Fee: Separate fee will be charged by the District Hospital & Medical College.',
          'Registration (RN) fee for U.P. State Nursing Council will be payed by students.',
          'Sports and visits charges/fee will be payed by students'
        ]
      },
      semesterStructure: {
        semesters: [
          { title: '1st Semester', subjects: ['General Science', 'Communicative English', 'Applied Anatomy & Physiology', 'Applied Sociology & Psychology', 'Nursing Foundations I'] },
          { title: '2nd Semester', subjects: ['Applied Biochemistry', 'Applied Nutrition & Dietetics', 'Nursing Foundations II', 'Health/Nursing Informatics & technology'] },
          { title: '3rd Semester', subjects: ['Applied Microbiology, and Infection control including Safety', 'Pharmacology I & Pathology I', 'Adult Health Nursing I'] },
          { title: '4th Semester', subjects: ['Professional values & Ethics including bioethics', 'Pharmacology II, Pathology II & Genetics', 'Adult Health Nursing II'] },
          { title: '5th Semester', subjects: ['Child Health Nursing I', 'Mental Health Nursing I', 'Educational Technology/Nursing Education', 'Introduction to Forensic Nursing and Indian Laws', 'Community Health Nursing I'] },
          { title: '6th Semester', subjects: ['Nursing Research and Statistics', 'Child Health Nursing II', 'Mental Health Nursing II', 'Midwifery /Obstetrics & Genecology I'] },
          { title: '7th Semester', subjects: ['Nursing Management & Leadership', 'Community Health Nursing II', 'Midwifery and /Obstetrics & Genecology II'] },
          { title: '8th Semester', subjects: ['Internship (Intensive practicum/ Residency posting)'] }
        ],
        note: 'Besides main course of structure there are elective and mandatory modules extra-curricular activities, educational visits, research projects & Thesis role play working models and group activities.'
      },
      durationDetails: {
        first7Semesters: [
          { item: 'Total Weeks per Semester:', value: '26 weeks per semester' },
          { item: 'Number of Weeks per Semester for instruction', value: '20 weeks' },
          { item: 'Number of Working Days', value: 'Minimum of 100 working days' },
          { item: 'Examination and Preparatory Holidays', value: '6 weeks' },
          { item: 'Vacation', value: '3 weeks' },
          { item: 'Holidays', value: '1 week' },
          { item: 'Examination and Preparatory Holidays', value: '2 weeks' }
        ],
        eighthSemester: [
          { item: 'One semester', value: '22 weeks' },
          { item: 'Vacation', value: '1 week' },
          { item: 'Holidays', value: '1 week' },
          { item: 'Examination and Preparatory Holidays', value: '2 weeks' }
        ]
      }
    },
    'gnm': {
      title: 'GENERAL NURSING AND MIDWIFERY',
      short: 'G.N.M.',
      duration: '3 Years',
      eligibility: '10+2 (Any stream with English), Minimum 40% marks (35% for reserved categories)',
      affiliation: 'U.P. State Medical Faculty, Lucknow',
      recognition: 'U.P. Nurses & Midwives Council, INC',
      shortDescription: 'A diploma program focused on developing skilled nurses with expertise in general nursing and midwifery practices.',
      description: 'The G.N.M. program prepares students to provide first-level nursing care in hospitals and community settings. The course covers anatomy, nutrition, first aid, community health nursing, and midwifery. Students are trained in both hospital and field settings to develop a holistic understanding of patient care, particularly maternal and child health.',
      jobProspects: 'This course helps the students to develop ability to function effectively with the health professional and participate as a member of health team to deliver preventive and rehabilitative health care services. After completion of the course the student will be able to work in Primary Health Centers (PHCs), Sub-centers & District Hospitals, Private Clinics & Nursing Homes, Mother & Child Welfare Programs, ASHA and ANM Supervisory Roles, Private practice as midwives (after registration), Contractual Government Jobs via NHM & other state programs and other institutions. Rural healthcare schemes in Uttar Pradesh often prioritize hiring G.N.M. diploma holders for women and child welfare programs. NHM Uttar Pradesh frequently announces contract-based roles for G.N.M. and A.N.M.',
      feeStructure: {
        fees: [
          { sno: 1, detail: 'Tuition Fee', year1: '54,000', year2: '54,000', year3: '54,000', remark: 'Annual' },
          { sno: 2, detail: 'Admission Fee', year1: '10,000', year2: '-', year3: '-', remark: 'One-Time' },
          { sno: 3, detail: 'Examination Fee', year1: '3,500', year2: '3,500', year3: '3,500', remark: 'Annual' },
          { sno: 4, detail: 'Affiliation Fee', year1: '3,500', year2: '3,500', year3: '3,500', remark: 'Annual' },
          { sno: 5, detail: 'Miscellaneous Charges', year1: '39,000', year2: '49,000', year3: '44,000', remark: 'Annual' }
        ],
        totals: { year1: '1,10,000', year2: '1,10,000', year3: '1,05,000' },
        grandTotal: '3,25,000',
        note: [
          'External Practical Examination and Clinical Posting Fee: Separate fee will be charged by the District Hospital & Medical College.',
          'Registration (RN) fee for U.P. State Nursing Council will be payed by students.',
          'Sports and visits charges/fee will be payed by students'
        ]
      },
      semesterStructure: {
        semesters: [
          { title: '1st Year', subjects: ['Bio-Science', 'Behavioural Science', 'Fundamental of Nursing & First Aid', 'Community Health Nursing', 'English & Computer Education'] },
          { title: '2nd Year', subjects: ['Medical Surgical Nursing-I', 'Medical Surgical Nursing-II', 'Child Health Nursing', 'Mental Health Nursing', 'Midwifery and Gynecological', 'Community Health Nursing II'] },
          { title: '3rd Year', subjects: ['Integrated Supervised Internship)', 'Nursing Education', 'Introduction to Research and Statistics', 'Professional Trends and Adjustment', 'Nursing Administration and Ward Management'] }
        ],
        note: 'Besides main course of structure there are extra-curricular activities, educational visits, research projects role play working models and group activities.'
      },
      durationDetails: {
        first7Semesters: [
          { item: 'Course duration', value: '3 Years' },
          { item: 'Weeks Available', value: '52 Weeks' },
          { item: 'Vacation', value: '4 Weeks' },
          { item: 'Examination (including preparatory)', value: '2 Weeks' },
          { item: 'Available weeks', value: '46 Weeks' },
          { item: 'Hours per week', value: '40 Hours' },
          { item: 'Hours available per academic year (1st & 2nd Year)', value: '1840 (46 Weeks x 40 Hours) X 2 = 3680' }
        ],
        eighthSemester: [
          { item: 'Hours available for 3rd Year (Part I)', value: '960 (24 Weeks × 40 hours)' },
          { item: 'Internship (Part II)', value: '1248 (26 Weeks × 48 hours)' },
          { item: 'Total', value: '5888 (26 Weeks × 48 hours)' }
        ]
      }
    },
    'anm': {
      title: 'AUXILIARY NURSE MIDWIFE',
      short: 'A.N.M.',
      duration: '2 Years',
      eligibility: '10+2 pass (Any stream)',
      affiliation: 'U.P. State Medical Faculty, Lucknow',
      recognition: 'U.P. Nurses & Midwives Council, INC',
      shortDescription: 'A foundational nursing program preparing students for primary healthcare and midwifery services in rural and urban settings.',
      description: 'The A.N.M. program is designed to train students in basic nursing, midwifery, and maternal and child health care. Students learn fundamental nursing practices, community healthcare, and family welfare services. The program is ideal for those aiming to serve in rural or semi-urban areas with direct patient interaction.',
      jobProspects: 'On completion of the course the student will be eligible to work in Health Workers in Rural Sub-Centers & PHCs, ASHA Coordinators, Female Health Workers under NHM, Village Health Guides, Basic maternal care assistants in private nursing homes, polyclinies and other institutions. The Government of Uttar Pradesh actively recruits ANMs for rural healthcare programs, especially under initiatives like Mission Indradhanush and Janani Suraksha Yojana. NHM Uttar Pradesh frequently announces contract-based roles for G.N.M. and A.N.M.',
      feeStructure: {
        fees: [
          { sno: 1, detail: 'Tuition Fee', year1: '36,000', year2: '36,000', remark: 'Annual' },
          { sno: 2, detail: 'Admission Fee', year1: '10,000', year2: '-', remark: 'One-Time' },
          { sno: 3, detail: 'Examination Fee', year1: '5,000', year2: '5,000', remark: 'Annual' },
          { sno: 4, detail: 'Affiliation Fee', year1: '3,500', year2: '3,500', remark: 'Annual' },
          { sno: 5, detail: 'Miscellaneous Charges', year1: '65,500', year2: '60,500', remark: 'Annual' }
        ],
        totals: { year1: '1,20,000', year2: '1,05,000' },
        grandTotal: '2,25,000',
        note: [
          'External Practical Examination and Clinical Posting Fee: Separate fee will be charged by the District Hospital & Medical College.',
          'Registration (RN) fee for U.P. State Nursing Council will be payed by students.',
          'Sports and visits charges/fee will be payed by students'
        ]
      },
      semesterStructure: {
        semesters: [
          { title: '1st Year', subjects: ['Community Health Nursing', 'Health Promotion', 'Primary Health Care Nursing-1', 'Child Health Nursing', 'Health Center Management'] },
          { title: '2nd Year', subjects: ['Midwifery', 'Antenatal Ward', 'Intranatal Labour Room', 'Post Natal Ward', 'Neonatal Care Unit', 'Child Health', 'Community Health & Health Center Management'] }
        ],
        note: 'Besides main course of structure there are extra-curricular activities, educational visits, role play working models and group activities.'
      },
      durationDetails: {
        first7Semesters: [
          { item: 'Course duration', value: '2 Years' },
          { item: 'Weeks Available', value: '52 Weeks' },
          { item: 'Vacation', value: '4 Weeks' },
          { item: 'Examination (including preparatory)', value: '2 Weeks' },
          { item: 'Available weeks', value: '46 Weeks' },
          { item: 'Hours per week', value: '40 Hours' },
          { item: 'Hours available per academic year (1st & 2nd Year)', value: '1720 (46 Weeks x 40 Hours) X 2 = 2440 Hours' }
        ],
        eighthSemester: [
          { item: 'Internship (Part II)', value: '1152 (24 Weeks × 48 hours)' },
          { item: 'Total', value: '3592 hour' }
        ]
      }
    },
    'optometry': {
      title: 'DIPLOMA IN OPTOMETRY',
      short: 'D.OPTO.',
      duration: '2 Years',
      eligibility: '10+2 pass (Science stream preferred)',
      affiliation: 'U.P. State Medical Faculty, Lucknow',
      recognition: 'Recognized under the Paramedical Programs of UPSMF',
      shortDescription: 'A specialized program in eye care and vision science, training students in optometric practices and eye health management.',
      description: 'The Diploma in Optometry trains students in vision care, eye testing, dispensing optical aids, and diagnosing common ocular disorders. The curriculum includes optics, ocular anatomy, contact lens practice, and clinical training. Students are taught to work alongside ophthalmologists or run their own optical practices.',
      jobProspects: 'After completion of the course the student will be able to work in Optometrists in Eye Hospitals & Clinics, Assistants to Ophthalmologists, Optical Shop Owners or Managers, Vision Screeners in Schools & Community Camps Technicians in Eye Camps conducted by NGOs & Government, Railways and other institutions. There\'s a rising demand for optometrists due to increasing screen-time-related vision problems and government initiatives for school eye check-ups.',
      feeStructure: {
        fees: [
          { sno: 1, detail: 'Tuition Fee', year1: '18,000', year2: '18,000', remark: 'Annual' },
          { sno: 2, detail: 'Admission Fee', year1: '10,000', year2: '-', remark: 'One-Time' },
          { sno: 3, detail: 'Examination Fee', year1: '4,000', year2: '4,000', remark: 'Annual' },
          { sno: 4, detail: 'Affiliation Fee', year1: '500', year2: '500', remark: 'Annual' },
          { sno: 5, detail: 'Miscellaneous Charges', year1: '12,500', year2: '22,500', remark: 'Annual' }
        ],
        totals: { year1: '45,000', year2: '45,000' },
        grandTotal: '90,000',
        note: [
          'External Practical Examination and Clinical Posting Fee: Separate fee will be charged by the District Hospital & Medical College.',
          'Registration (RN) fee for U.P. State Nursing Council will be payed by students.',
          'Sports and visits charges/fee will be payed by students'
        ]
      },
      semesterStructure: {
        semesters: [
          { title: '1st Year', subjects: ['Basic English', 'Basic Computer Skills', 'General Anatomy and Physiology', 'Physiological Optics and Ocular Anatomy'] },
          { title: '2nd Year', subjects: ['Mechanical Optics and Lenses', 'Community Ophthalmology', 'Drugs used in Optometry', 'Nursing Procedures'] }
        ],
        note: 'Besides main course of structure there are extra-curricular activities, educational visits, role play working models and group activities.'
      },
      durationDetails: {
        first7Semesters: [
          { item: 'Course duration', value: '2 Years' },
          { item: 'Weeks Available', value: '37 Weeks' },
          { item: 'Vacation', value: '7 Weeks' },
          { item: 'Examination (including preparatory)', value: '2 Weeks' },
          { item: 'Available weeks', value: '35 Weeks' },
          { item: 'Hours per week', value: '36 Hours' },
          { item: 'Hours available per academic year (1st & 2nd Year)', value: '(35 Weeks x 36 Hours) X 2 = 2520 Hours' }
        ],
        eighthSemester: [
          { item: 'Total', value: '2520 hours' }
        ]
      }
    }
  };

  const course = courseData[courseId];

  if (!course) {
    return (
      <div className="py-16 text-center">
        <h2 className="text-2xl font-bold">Course not found</h2>
        <Link to="/courses" className="text-primary mt-4 inline-block">Back to Courses</Link>
      </div>
    );
  }

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <Link to="/courses" className="text-primary hover:underline">
            <i className="fas fa-arrow-left mr-2"></i>Back to Courses
          </Link>
          <Link to="/admission" className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
            Apply for Admission
          </Link>
        </div>

        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-4 md:p-8 mb-8">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">{course.title}</h1>
          <p className="text-lg md:text-xl text-gray-600 mb-6">({course.short})</p>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <i className="fas fa-clock text-primary mt-1"></i>
              <div>
                <span className="font-semibold text-gray-800">Duration:</span>
                <p className="text-gray-700">{course.duration}</p>
              </div>
            </div>
            {course.eligibility && (
              <div className="flex items-start gap-3">
                <i className="fas fa-graduation-cap text-primary mt-1"></i>
                <div>
                  <span className="font-semibold text-gray-800">Eligibility:</span>
                  <p className="text-gray-700">{course.eligibility}</p>
                </div>
              </div>
            )}
            {course.affiliation && (
              <div className="flex items-start gap-3">
                <i className="fas fa-university text-primary mt-1"></i>
                <div>
                  <span className="font-semibold text-gray-800">Affiliation:</span>
                  <p className="text-gray-700">{course.affiliation}</p>
                </div>
              </div>
            )}
            {course.recognition && (
              <div className="flex items-start gap-3">
                <i className="fas fa-certificate text-primary mt-1"></i>
                <div>
                  <span className="font-semibold text-gray-800">Recognition:</span>
                  <p className="text-gray-700">{course.recognition}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Short Description */}
        <div className="bg-primary/10 rounded-lg p-6 mb-8">
          <p className="text-lg text-gray-800">{course.shortDescription}</p>
        </div>

        {/* Description */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">About the Course</h2>
          <p className="text-gray-700 leading-relaxed">{course.description}</p>
        </div>

        {/* Job Prospects */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Job Prospects</h2>
          <p className="text-gray-700 leading-relaxed">{course.jobProspects}</p>
        </div>

        {/* Fee Structure */}
        {course.feeStructure && (
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-8 mb-8">
            <h2 className="text-lg md:text-2xl font-bold text-center text-purple-700 mb-6 border-4 border-purple-700 py-3">FEE STRUCTURE OF COURSE {course.short} ACADEMIC YEAR 2025-26</h2>
            <div className="overflow-x-auto -mx-4 md:mx-0">
              {(courseId === 'gnm' || courseId === 'anm' || courseId === 'optometry') ? (
                <table className="w-full border-4 border-primary min-w-[600px]">
                  <thead>
                    <tr className="bg-white border-4 border-primary">
                      <th className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-primary font-bold text-xs md:text-base">S.N.</th>
                      <th className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-primary font-bold text-xs md:text-base">Fee Details</th>
                      <th className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-primary font-bold text-xs md:text-base">1st Year</th>
                      <th className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-primary font-bold text-xs md:text-base">2nd Year</th>
                      {courseId === 'gnm' && <th className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-primary font-bold text-xs md:text-base">3rd Year</th>}
                      <th className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-primary font-bold text-xs md:text-base">Remark</th>
                    </tr>
                  </thead>
                  <tbody>
                    {course.feeStructure.fees.map((fee, index) => (
                      <tr key={index} className="bg-white">
                        <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center font-bold text-primary text-xs md:text-base">{fee.sno}</td>
                        <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 font-bold text-primary text-xs md:text-base">{fee.detail}</td>
                        <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-xs md:text-base">{fee.year1}</td>
                        <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-xs md:text-base">{fee.year2}</td>
                        {courseId === 'gnm' && <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-xs md:text-base">{fee.year3}</td>}
                        <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-xs md:text-base">{fee.remark}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100">
                      <td colSpan="2" className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center font-bold text-primary text-xs md:text-base">GRAND TOTAL</td>
                      <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center font-bold text-xs md:text-base">{course.feeStructure.totals.year1}</td>
                      <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center font-bold text-xs md:text-base">{course.feeStructure.totals.year2}</td>
                      {courseId === 'gnm' && <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center font-bold text-xs md:text-base">{course.feeStructure.totals.year3}</td>}
                      <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center font-bold text-xs md:text-base"></td>
                    </tr>
                  </tbody>
                </table>
              ) : (
                <table className="w-full border-4 border-primary min-w-[800px]">
                  <thead>
                    <tr className="bg-white border-4 border-primary">
                      <th rowSpan="2" className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-primary font-bold text-xs md:text-base">S.N.</th>
                      <th rowSpan="2" className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-primary font-bold text-xs md:text-base">Fee Details</th>
                      <th colSpan="2" className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-primary font-bold text-xs md:text-base">1st Year</th>
                      <th colSpan="2" className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-primary font-bold text-xs md:text-base">2nd Year</th>
                      <th colSpan="2" className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-primary font-bold text-xs md:text-base">3rd Year</th>
                      <th colSpan="2" className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-primary font-bold text-xs md:text-base">4th Year</th>
                    </tr>
                    <tr className="bg-white border-4 border-primary">
                      <th className="border-4 border-primary px-2 md:px-4 py-1 md:py-2 text-primary font-bold text-xs md:text-base">1st Sem</th>
                      <th className="border-4 border-primary px-2 md:px-4 py-1 md:py-2 text-primary font-bold text-xs md:text-base">2nd Sem</th>
                      <th className="border-4 border-primary px-2 md:px-4 py-1 md:py-2 text-primary font-bold text-xs md:text-base">3rd Sem</th>
                      <th className="border-4 border-primary px-2 md:px-4 py-1 md:py-2 text-primary font-bold text-xs md:text-base">4th Sem</th>
                      <th className="border-4 border-primary px-2 md:px-4 py-1 md:py-2 text-primary font-bold text-xs md:text-base">5th Sem</th>
                      <th className="border-4 border-primary px-2 md:px-4 py-1 md:py-2 text-primary font-bold text-xs md:text-base">6th Sem</th>
                      <th className="border-4 border-primary px-2 md:px-4 py-1 md:py-2 text-primary font-bold text-xs md:text-base">7th Sem</th>
                      <th className="border-4 border-primary px-2 md:px-4 py-1 md:py-2 text-primary font-bold text-xs md:text-base">8th Sem</th>
                    </tr>
                  </thead>
                  <tbody>
                    {course.feeStructure.fees.map((fee, index) => (
                      <tr key={index} className="bg-white">
                        <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center font-bold text-primary text-xs md:text-base">{fee.sno}</td>
                        <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 font-bold text-primary text-xs md:text-base">{fee.detail}</td>
                        <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-xs md:text-base">{fee.sem1}</td>
                        <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-xs md:text-base">{fee.sem2}</td>
                        <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-xs md:text-base">{fee.sem3}</td>
                        <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-xs md:text-base">{fee.sem4}</td>
                        <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-xs md:text-base">{fee.sem5}</td>
                        <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-xs md:text-base">{fee.sem6}</td>
                        <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-xs md:text-base">{fee.sem7}</td>
                        <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center text-xs md:text-base">{fee.sem8}</td>
                      </tr>
                    ))}
                    <tr className="bg-gray-100">
                      <td colSpan="2" className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center font-bold text-primary text-xs md:text-base">GRAND TOTAL</td>
                      <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center font-bold text-xs md:text-base">{course.feeStructure.totals.sem1}</td>
                      <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center font-bold text-xs md:text-base">{course.feeStructure.totals.sem2}</td>
                      <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center font-bold text-xs md:text-base">{course.feeStructure.totals.sem3}</td>
                      <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center font-bold text-xs md:text-base">{course.feeStructure.totals.sem4}</td>
                      <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center font-bold text-xs md:text-base">{course.feeStructure.totals.sem5}</td>
                      <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center font-bold text-xs md:text-base">{course.feeStructure.totals.sem6}</td>
                      <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center font-bold text-xs md:text-base">{course.feeStructure.totals.sem7}</td>
                      <td className="border-4 border-primary px-2 md:px-4 py-2 md:py-3 text-center font-bold text-xs md:text-base">{course.feeStructure.totals.sem8}</td>
                    </tr>
                    <tr className="bg-white">
                      <td colSpan="2" className="border-4 border-primary px-2 md:px-4 py-3 md:py-4 text-center font-bold text-base md:text-xl">{course.feeStructure.grandTotal}</td>
                      <td colSpan="2" className="border-4 border-primary px-2 md:px-4 py-3 md:py-4 text-center font-bold text-sm md:text-lg">{course.feeStructure.yearTotals.year1}</td>
                      <td colSpan="2" className="border-4 border-primary px-2 md:px-4 py-3 md:py-4 text-center font-bold text-sm md:text-lg">{course.feeStructure.yearTotals.year2}</td>
                      <td colSpan="2" className="border-4 border-primary px-2 md:px-4 py-3 md:py-4 text-center font-bold text-sm md:text-lg">{course.feeStructure.yearTotals.year3}</td>
                      <td colSpan="2" className="border-4 border-primary px-2 md:px-4 py-3 md:py-4 text-center font-bold text-sm md:text-lg">{course.feeStructure.yearTotals.year4}</td>
                    </tr>
                  </tbody>
                </table>
              )}
            </div>
            <div className="mt-6">
              <h3 className="font-bold text-lg mb-3 underline">Note:</h3>
              <p className="text-gray-700 mb-2">The above fee structure does <span className="font-bold">not include</span> the following charges, which will be applicable as per institutional norms and notified separately during the academic session.</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {course.feeStructure.note.map((note, index) => (
                  <li key={index}>{note}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Semester Structure */}
        {course.semesterStructure && (
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-8 mb-8">
            <h2 className="text-lg md:text-2xl font-bold text-center text-purple-700 mb-6 border-4 border-black py-3">{(courseId === 'gnm' || courseId === 'anm' || courseId === 'optometry') ? 'YEAR-WISE COURSE STRUCTURE' : 'SEMESTER-WISE COURSE STRUCTURE'}</h2>
            <div className="overflow-x-auto -mx-4 md:mx-0 px-4 md:px-0 mb-6">
              <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-6">
                {course.semesterStructure.semesters.map((sem, index) => (
                  <div key={index} className="bg-gradient-to-br from-white to-primary/5 rounded-lg shadow-md p-4 border-l-4 border-primary hover:shadow-lg transition-shadow min-w-[280px] md:min-w-0 flex-shrink-0">
                    <h3 className="font-bold text-lg mb-3 underline italic text-primary">{sem.title}</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                      {sem.subjects.map((subject, idx) => (
                        <li key={idx}>{subject}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm"><span className="font-bold underline italic">Note:-</span> {course.semesterStructure.note}</p>
            </div>
          </div>
        )}

        {/* Duration of Course */}
        {course.durationDetails && (
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-8">
            <h2 className="text-lg md:text-2xl font-bold text-center text-purple-700 mb-6 border-4 border-black py-3">DURATION OF COURSE</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-3 underline italic">{(courseId === 'gnm' || courseId === 'anm' || courseId === 'optometry') ? 'Duration:' : 'Duration: One Semester Plan for the first 7 Semesters'}</h3>
                <ul className="space-y-2 text-sm">
                  {course.durationDetails.first7Semesters.map((item, index) => (
                    <li key={index} className="flex justify-between">
                      <span>{item.item}</span>
                      <span className="ml-4">: {item.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-3 underline italic">{courseId === 'gnm' ? '3rd Year' : (courseId === 'anm' || courseId === 'optometry') ? 'Total' : '8th Semester'}</h3>
                <ul className="space-y-2 text-sm">
                  {course.durationDetails.eighthSemester.map((item, index) => (
                    <li key={index} className="flex justify-between">
                      <span>{item.item}</span>
                      <span className="ml-4">: {item.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
