import { Link } from 'react-router-dom';

export default function Courses() {
  const coursesOffered = [
    { title: "BACHELOR OF SCIENCE IN NURSING", short: "B.SC. NURSING", duration: "4 Years", id: "bsc-nursing" },
    { title: "GENERAL NURSING AND MIDWIFERY", short: "G.N.M.", duration: "3 Years", id: "gnm" },
    { title: "AUXILIARY NURSE MIDWIFE", short: "A.N.M.", duration: "2 Years", id: "anm" },
    { title: "DIPLOMA IN OPTOMETRY", short: "D.OPTO.", duration: "2 Years", id: "optometry" }
  ];

  const upcomingCourses = [
    { title: "MASTER OF SCIENCE IN NURSING", short: "M.SC. NURSING", duration: "2 Years", id: "msc-nursing" },
    { title: "POST BASIC BACHELOR OF SCIENCE IN NURSING", short: "POST B.SC. NURSING", duration: "2 Years", id: "post-bsc-nursing" }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="section-header">
          <h2>Our Courses</h2>
          <p>Professional nursing and healthcare programs</p>
        </div>

        {/* Courses Offered */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">Courses Offered</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {coursesOffered.map((course, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-t-4 border-primary group">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-graduation-cap text-primary text-2xl"></i>
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-1">{course.title}</h4>
                <p className="text-base text-gray-600 mb-3">({course.short})</p>
                <div className="flex items-center gap-2 mb-4">
                  <i className="fas fa-clock text-primary text-sm"></i>
                  <span className="text-gray-700 font-semibold text-sm">{course.duration}</span>
                </div>
                <Link to={`/courses/${course.id}`} className="block w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 active:scale-95 text-center">
                  Know More <i className="fas fa-arrow-right ml-2"></i>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Courses */}
        <div>
          <h3 className="text-3xl font-bold mb-8 text-center text-gray-800">Upcoming Courses</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {upcomingCourses.map((course, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-primary/5 rounded-lg shadow-lg p-6 border-2 border-dashed border-primary hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-primary text-white px-3 py-1 text-xs font-semibold rounded-bl-lg">
                  Coming Soon
                </div>
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  <i className="fas fa-clock text-primary text-2xl"></i>
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-1">{course.title}</h4>
                <p className="text-base text-gray-600 mb-3">({course.short})</p>
                <div className="flex items-center gap-2 mb-4">
                  <i className="fas fa-clock text-primary text-sm"></i>
                  <span className="text-gray-700 font-semibold text-sm">{course.duration}</span>
                </div>
                <Link to={`/upcoming-courses/${course.id}`} className="block w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 active:scale-95 text-center">
                  Know More <i className="fas fa-arrow-right ml-2"></i>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
