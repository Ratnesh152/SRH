import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src="/images/logo.png" alt="Logo" className="w-16 h-16" />
              <div>
                <h3 className="text font-bold">S.R. Hospital & Medical Institute
Nursing & Allied and Healthcare College
</h3>
                <p className="text-sm text-gray-400"></p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">Excellence in healthcare and nursing education since 2017. Approved by UP State Medical Faculty and INC (College Code: 1345).</p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-primary hover:bg-accent rounded-full flex items-center justify-center transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-primary hover:bg-accent rounded-full flex items-center justify-center transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-primary hover:bg-accent rounded-full flex items-center justify-center transition-colors">
                <i className="fab fa-x-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-primary hover:bg-accent rounded-full flex items-center justify-center transition-colors">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-primary hover:bg-accent rounded-full flex items-center justify-center transition-colors">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-accent">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i>Home</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i>About Us</Link></li>
              <li><Link to="/admission" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i>Admission</Link></li>
              <li><Link to="/academics" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i>Academics</Link></li>
              <li><Link to="/gallery" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i>Gallery</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i>Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-accent">Academics</h4>
            <ul className="space-y-2">
              <li><Link to="/academics/courses" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i>Courses</Link></li>
              <li><Link to="/academics/facilities" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i>Facilities</Link></li>
              <li><Link to="/academics/faculty" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i>Faculty</Link></li>
              <li><Link to="/academics/result" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i>Result</Link></li>
              <li><Link to="/placement" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i>Placement</Link></li>
              <li><Link to="/anti-ragging" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i>Anti-Ragging</Link></li>
              <li><a href="/documents/academic-policy.html" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-accent transition-colors flex items-center gap-2"><i className="fas fa-chevron-right text-xs"></i>Academic Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-accent">Contact Info</h4>
            <div className="space-y-3 text-gray-300 text-sm">
              <p className="flex items-start gap-2">
                <i className="fas fa-map-marker-alt text-accent mt-1"></i>
                <span>Sehmo-Dasiya Basti UP 272150</span>
              </p>
              <p className="flex items-center gap-2">
                <i className="fas fa-phone text-accent"></i>
                <a href="tel:+916203959883" className="hover:text-accent">+91 6203959883</a>
              </p>
              <p className="flex items-center gap-2">
                <i className="fas fa-envelope text-accent"></i>
                <a href="mailto:info@srhnursing.in" className="hover:text-accent">info@srhnursing.in</a>
              </p>
              <p className="flex items-center gap-2">
                <i className="fas fa-clock text-accent"></i>
                <span>Mon - Sat: 8:00 AM - 6:00 PM</span>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">&copy; 2025 S.R. Hospital & Medical Institute. All rights reserved.</p>
            <p className="text-gray-400 text-sm">@ <a href="https://ravichaudhary9580.github.io/Portfolio-New/" className="hover:text-accent" target="_blank">dev.ravi</a> | <a href="tel:+919580156837" className="hover:text-accent">+91 9580156837</a></p>
            <div className="flex gap-4 text-sm">
              <a href="/documents/academic-policy.html" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors">Academic Policy</a>
              <span className="text-gray-600">|</span>
              <a href="/documents/privacy-policy.html" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent transition-colors">Privacy Policy</a>
              <span className="text-gray-600">|</span>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors">Terms & Conditions</a>
              <span className="text-gray-600">|</span>
              <Link to="/sitemap" className="text-gray-400 hover:text-accent transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
