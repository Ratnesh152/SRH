import { useParams, Link } from 'react-router-dom';

export default function UpcomingCourseDetail() {
  const { courseId } = useParams();

  const courseData = {
    'msc-nursing': {
      title: 'MASTER OF SCIENCE IN NURSING',
      short: 'M.SC. NURSING',
      duration: '2 Years (Full-time program)',
      eligibility: 'B.Sc Nursing/Post B.Sc Nursing with a minimum of 55% marks, 1-year experience after Registration (RN/RM), as prescribed by the Indian Nursing Council (INC)',
      affiliation: 'Atal Bihari Vajpayee Medical University, Lucknow',
      recognition: 'Indian Nursing Council (INC), U.P. Nurses & Midwives Council',
      shortDescription: 'An advanced postgraduate program designed to develop specialized nursing professionals with expertise in clinical practice, research, and leadership.',
      description: 'M.Sc. Nursing is a postgraduate program designed to prepare registered nurses for advanced practice roles in healthcare. The program focuses on clinical expertise, leadership, education, and research. It integrates evidence-based practice, ethical nursing care, and essential management strategies in dynamic healthcare environments. The course curriculum is aligned with the Indian Nursing Council standards and aims to build capacity in critical thinking, advanced clinical skills, nursing education, and nursing research.',
      jobProspects: 'M.Sc Nursing graduates are qualified for a wide range of professional roles, including: Nursing Tutors and Faculty in Nursing Colleges and Universities, Nursing Superintendents and Hospital Administrators, Clinical Nurse Specialists, Research Coordinators, Public Health Nurses, Consultants for healthcare and policy institutions, Opportunities in Government, NGOs, International Healthcare Settings, and Military Nursing Services. There is an increasing demand for nurses with advanced qualifications in both clinical and academic sectors, nationally and globally.',
      semesterStructure: {
        semesters: [
          { title: '1st Year', subjects: ['Nursing Education', 'Advance Nursing Practice', 'Clinical Speciality I', 'Nursing Research & Statistics'] },
          { title: '2nd Year', subjects: ['Nursing Management', 'Clinical Speciality II'] }
        ],
        note: 'Besides main course of structure there are Research projects, thesis publising, extra-curricular activities, educational visits, working models and group activities.'
      },
      durationDetails: {
        first7Semesters: [
          { item: 'Course duration', value: '2 Years' },
          { item: 'Weeks Available', value: '52 Weeks' },
          { item: 'Vacation & holidays', value: '7 Weeks' },
          { item: 'Examination (including preparatory)', value: '2 Weeks' },
          { item: 'Available weeks', value: '43 Weeks' },
          { item: 'Hours per week', value: '40 Hours' },
          { item: 'Hours available per academic year (1st & 2nd Year)', value: '(43 Weeks x 40 Hours) X 2 = 3440 Hours' }
        ],
        eighthSemester: [
          { item: 'Total', value: '3440 hours' }
        ]
      },
      status: 'coming-soon'
    },
    'post-bsc-nursing': {
      title: 'POST BASIC BACHELOR OF SCIENCE IN NURSING',
      short: 'POST B.SC. NURSING',
      duration: '2 Years',
      eligibility: 'General Nursing & Midwifery (GNM) qualified with valid Registration as Registered Nurse & Registered Midwife (RN/RM) with any State Nursing Council.',
      affiliation: 'Atal Bihari Vajpayee Medical University, Lucknow',
      recognition: 'Indian Nursing Council (INC), U.P. Nurses & Midwives Council',
      shortDescription: 'A bridge program for diploma holders to upgrade their qualifications to a bachelor\'s degree in nursing.',
      description: 'Post Basic B.Sc Nursing is a two-year undergraduate program aimed at upgrading diploma-holding registered nurses to a graduate level. The program builds upon existing knowledge and experience while incorporating advanced nursing concepts, professional ethics, and evidence-based clinical practices. It provides a foundation for leadership roles in the nursing profession and serves as a bridge for higher studies such as M.Sc Nursing.',
      jobProspects: 'Graduates of Post Basic B.Sc Nursing can: Work as Staff Nurses in hospitals (public or private), Take up Teaching roles in ANM/GNM Schools, Serve in community health projects and rural healthcare missions, Pursue further education like M.Sc Nursing or Hospital Administration, Apply for government and public sector nursing roles. This qualification also meets eligibility for promotions, higher pay scales, and international career opportunities.',
      semesterStructure: {
        semesters: [
          { title: '1st Year', subjects: ['Nursing Foundation', 'Nutrition & Dietetics', 'Bichemistry & Biophysics', 'Psychology', 'Maternal Nursing', 'Child Health Nursing', 'Microbiology', 'Medical & Surgical Nursing'] },
          { title: '2nd Year', subjects: ['Sociology', 'Community health nursing', 'Mental Health Nursing', 'Introduction to nursing education', 'Introduction to nursing administration', 'Introduction t Nursing Research & Statistics', 'Environmental Science'] }
        ],
        note: 'Besides main course of structure there are Research projects, thesis publising, extra-curricular activities, educational visits, working models and group activities.'
      },
      durationDetails: {
        first7Semesters: [
          { item: 'Course duration', value: '2 Years' },
          { item: 'Weeks Available', value: '52 Weeks' },
          { item: 'Vacation & holidays', value: '7 Weeks' },
          { item: 'Examination (including preparatory)', value: '2 Weeks' },
          { item: 'Available weeks', value: '43 Weeks' },
          { item: 'Hours per week', value: '40 Hours' },
          { item: 'Hours available per academic year (1st & 2nd Year)', value: '(43 Weeks x 40 Hours) X 2 = 3440 Hours' }
        ],
        eighthSemester: [
          { item: 'Total', value: '3440 hours' }
        ]
      },
      status: 'coming-soon'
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
            Inquire About This Course
          </Link>
        </div>

        {/* Coming Soon Badge */}
        <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-8 rounded">
          <div className="flex items-center">
            <i className="fas fa-info-circle text-2xl mr-3"></i>
            <div>
              <p className="font-bold">Coming Soon</p>
              <p className="text-sm">This course will be available in the upcoming academic session. Contact us for more information.</p>
            </div>
          </div>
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

        {/* Course Structure */}
        {course.semesterStructure && (
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-8 mb-8">
            <h2 className="text-lg md:text-2xl font-bold text-center text-purple-700 mb-6 border-4 border-black py-3">YEAR-WISE COURSE STRUCTURE</h2>
            <div className="overflow-x-auto -mx-4 md:mx-0 px-4 md:px-0 mb-6">
              <div className="flex md:grid md:grid-cols-2 gap-6">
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
          <div className="bg-white rounded-lg shadow-lg p-4 md:p-8 mb-8">
            <h2 className="text-lg md:text-2xl font-bold text-center text-purple-700 mb-6 border-4 border-black py-3">DURATION OF COURSE</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-3 underline italic">Duration:</h3>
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
                <h3 className="font-bold text-lg mb-3 underline italic">Total</h3>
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

        {/* Contact CTA */}
        <div className="bg-gradient-to-r from-primary to-primary/80 rounded-lg shadow-lg p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Interested in This Course?</h2>
          <p className="mb-6">Contact us to learn more about admission requirements, fee structure, and course commencement dates.</p>
          <Link to="/admission" className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Contact Us <i className="fas fa-arrow-right ml-2"></i>
          </Link>
        </div>
      </div>
    </div>
  );
}
