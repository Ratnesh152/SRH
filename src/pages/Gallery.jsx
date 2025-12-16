import { useState, useEffect } from 'react'
import { API_URL } from '../config'
import '../index.css'

export default function Gallery() {
  const [galleries, setGalleries] = useState([])
  const [selectedYear, setSelectedYear] = useState('All')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [activeGallery, setActiveGallery] = useState(null)
  const [lightboxImage, setLightboxImage] = useState(null)

  useEffect(() => {
    fetchGalleries();
  }, []);

  const fetchGalleries = async () => {
    try {
      const res = await fetch(`${API_URL}/gallery`);
      if (res.ok) {
        const data = await res.json();
        setGalleries(data);
      }
    } catch (error) {
      console.error('Error fetching galleries:', error);
    }
  };

  const categories = [...new Set(galleries.map(g => g.category))]
  const years = [...new Set(galleries.map(g => g.year))].sort((a, b) => b - a)

  const filteredItems = galleries.filter(g => {
    if (selectedCategory !== 'All' && g.category !== selectedCategory) return false;
    if (selectedYear !== 'All' && g.year !== selectedYear) return false;
    return true;
  });

  const openModal = (gallery) => {
    setActiveGallery(gallery)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setActiveGallery(null)
  }

  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [modalOpen])



  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50 via-white to-indigo-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full filter blur-3xl opacity-10 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-400 rounded-full filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-block mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-full text-xs md:text-sm font-semibold uppercase tracking-wider shadow-lg">
              <i className="fas fa-images mr-2"></i>Photo Gallery
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">Our Gallery</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-4">Explore our memorable events and activities</p>
          <div className="flex items-center justify-center gap-2">
            <div className="w-12 md:w-16 h-1 bg-gradient-to-r from-transparent to-blue-600 rounded-full"></div>
            <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse"></div>
            <div className="w-12 md:w-16 h-1 bg-gradient-to-l from-transparent to-indigo-600 rounded-full"></div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 md:mb-12 bg-white p-4 md:p-6 rounded-xl md:rounded-2xl shadow-lg">
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <div className="flex-1">
              <label className="flex items-center gap-2 font-semibold text-gray-700 text-sm md:text-base mb-2">
                <i className="fas fa-calendar-alt text-blue-600"></i>
                Year:
              </label>
              <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors bg-gray-50 font-medium text-sm md:text-base">
                <option value="All">All Years</option>
                {years.map(year => <option key={year} value={year}>{year}</option>)}
              </select>
            </div>
            <div className="flex-1">
              <label className="flex items-center gap-2 font-semibold text-gray-700 text-sm md:text-base mb-2">
                <i className="fas fa-filter text-blue-600"></i>
                Category:
              </label>
              <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors bg-gray-50 font-medium text-sm md:text-base">
                <option value="All">All Categories</option>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {filteredItems.map((item, index) => (
            <div key={item._id} onClick={() => openModal(item)} className="group bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 cursor-pointer transform" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="h-48 md:h-56 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 flex items-center justify-center relative overflow-hidden">
                <img src={`${API_URL.replace('/api', '')}${item.images[0]}`} alt={item.category} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" onError={(e) => { e.target.style.display = 'none'; e.target.nextElementSibling.style.display = 'flex' }} />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 items-center justify-center hidden">
                  <i className="fas fa-images text-white text-5xl md:text-7xl opacity-40"></i>
                </div>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-black/40 backdrop-blur-sm px-2 py-1 md:px-3 rounded-full">
                  <span className="text-white text-xs md:text-sm font-semibold">{item.images.length} Photos</span>
                </div>
              </div>
              <div className="p-4 md:p-6 bg-gradient-to-b from-white to-gray-50">
                <h3 className="text-base md:text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">{item.category}</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500">
                    <i className="fas fa-calendar text-blue-500"></i>
                    <span>{item.year}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {modalOpen && activeGallery && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[1000] flex items-center justify-center p-2 md:p-4 animate-fadeIn pt-20" onClick={closeModal}>
            <div className="bg-white rounded-2xl md:rounded-3xl max-w-6xl w-full max-h-[85vh] md:max-h-[70vh] overflow-hidden shadow-2xl transform animate-slideUp" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 md:p-6 flex justify-between items-center shadow-lg z-10">
                <div className="flex-1 pr-2">
                  <h3 className="text-lg md:text-2xl font-bold mb-1 line-clamp-2">{activeGallery.category}</h3>
                  <div className="flex items-center gap-2 text-blue-100">
                    <i className="fas fa-calendar text-xs md:text-base"></i>
                    <span className="text-xs md:text-sm">{activeGallery.year}</span>
                  </div>
                </div>
                <button onClick={closeModal} className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-300 flex items-center justify-center text-xl md:text-2xl hover:rotate-90 transform flex-shrink-0">&times;</button>
              </div>
              <div className="overflow-y-auto max-h-[calc(95vh-80px)] md:max-h-[calc(90vh-100px)]">
                <div className="p-4 md:p-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                  {activeGallery.images.map((img, idx) => (
                    <div key={idx} className="group aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg md:rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 relative">
                      <img src={`${API_URL.replace('/api', '')}${img}`} alt={`${activeGallery.category} ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 cursor-pointer" onClick={(e) => { e.stopPropagation(); setLightboxImage(img); }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Lightbox */}
        {lightboxImage && (
          <div className="fixed inset-0 bg-black/95 z-[10001] flex items-center justify-center p-4" onClick={() => setLightboxImage(null)}>
            <button onClick={() => setLightboxImage(null)} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white text-2xl flex items-center justify-center">&times;</button>
            <img src={`${API_URL.replace('/api', '')}${lightboxImage}`} alt="Gallery Image" className="max-w-full max-h-[90vh] object-contain cursor-pointer" onClick={() => setLightboxImage(null)} />
          </div>
        )}
      </div>
    </section>
  )
}
