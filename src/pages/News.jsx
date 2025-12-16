import { useEffect, useRef, useState } from 'react';
import { API_URL } from '../config';

export default function News() {
  const scrollRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');



  const handleShare = (news) => {
    if (navigator.share) {
      navigator.share({
        title: news.title,
        text: `${news.category} - ${news.date}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(`${news.title} - ${window.location.href}`);
      alert('Link copied to clipboard!');
    }
  };

  const [newsItems, setNewsItems] = useState([]);
  const [previousEvents, setPreviousEvents] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(`${API_URL}/news`);
        if (res.ok) {
          const data = await res.json();
          setNewsItems(data.filter(n => !n.isPrevious));
          setPreviousEvents(data.filter(n => n.isPrevious));
        }
      } catch (error) {
        console.error('Error fetching news:', error);
      }
    };
    fetchNews();
  }, []);

  const filteredEvents = previousEvents.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || event.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-t from-primary to-accent text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-32 h-32 border-4 border-white rounded-full animate-ping"></div>
          <div className="absolute top-20 right-20 w-24 h-24 border-4 border-white rotate-45 animate-spin" style={{animationDuration: '8s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-40 h-40 border-4 border-white rounded-full animate-pulse"></div>
          <div className="hidden md:block absolute top-1/3 right-1/3 w-28 h-28 border-4 border-white rotate-12 animate-bounce"></div>
           <div className="absolute bottom-10 right-10 w-32 h-32 border-4 border-white rounded-full animate-ping"></div>
           <div className="hidden md:block absolute bottom-10 left-20 w-28 h-28 bg-white" style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)', animation: 'spin 15s linear infinite reverse' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <i className="fas fa-newspaper text-6xl mb-6 animate-bounce"></i>
          <h1 className="text-5xl font-bold mb-6 animate-fade-in-up">Latest News & Updates</h1>
          <p className="text-xl opacity-90 animate-fade-in-up" style={{animationDelay: '0.2s'}}>Stay updated with our latest announcements and events</p>
        </div>
        <style>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fade-in-up {
            animation: fadeInUp 0.8s ease-out forwards;
          }
        `}</style>
      </section>

      {/* News Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="overflow-hidden">
            <div className="flex gap-8 animate-marquee-scroll">
              {[...newsItems, ...newsItems].map((news, i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 overflow-hidden group flex-shrink-0 w-80">
                <div className="bg-gradient-to-r from-primary to-secondary p-4">
                  <div className="flex justify-between items-center">
                    <span className="bg-white text-primary px-3 py-1 rounded-full text-xs font-bold">{news.category}</span>
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">NEW</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                    <i className="fas fa-calendar-alt"></i>
                    <span>{new Date(news.date).toLocaleDateString()}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-4 group-hover:text-primary transition-colors">{news.title}</h3>
                  <div className="flex items-center justify-between">
                    {news.pdfFile ? (
                      <a href={`${API_URL.replace('/api', '')}/${news.pdfFile}`} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline flex items-center gap-2">
                        <i className="fas fa-file-pdf"></i>
                        View PDF
                      </a>
                    ) : (
                      <span className="text-gray-400 text-sm">No PDF</span>
                    )}
                    <button onClick={() => handleShare(news)} className="text-gray-500 hover:text-primary transition-colors">
                      <i className="fas fa-share-alt"></i>
                    </button>
                  </div>
                </div>
              </div>
              ))}
            </div>
          </div>
          <style>{`
            @keyframes marquee-scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee-scroll {
              animation: marquee-scroll 10s linear infinite;
            }
            .animate-marquee-scroll:hover {
              animation-play-state: paused;
            }
          `}</style>
        </div>
      </section>

      {/* Previous Events Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Previous Events</h2>
            <p className="text-xl text-gray-600">Highlights from our past events and activities</p>
          </div>
          
          {/* Filter and Search */}
          <div className="flex flex-col md:flex-row gap-4 mb-8 max-w-2xl mx-auto">
            <input
              id="searchEvent"
              type="text"
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <select
              id="selectCategory"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">All Categories</option>
              <option value="Event">Event</option>
              <option value="Social">Social</option>
              <option value="Exam Fees">Exam Fees</option>
              <option value="Academic">Academic</option>
              <option value="Fee Notice">Fee Notice</option>
            </select>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredEvents.map((event, i) => (
              <div key={i} className="bg-gray-50 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
                {event.image ? (
                  <img src={`${API_URL.replace('/api', '')}/${event.image}`} alt={event.title} className="w-full h-48 object-cover" />
                ) : (
                  <div className="bg-gray-300 h-48 flex items-center justify-center">
                    <div className="text-center text-gray-600">
                      <i className="fas fa-image text-4xl mb-2"></i>
                      <p className="text-sm">Event Image</p>
                    </div>
                  </div>
                )}
                <div className="p-4">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-bold">{event.category}</span>
                  <h3 className="text-lg font-bold text-gray-800 mt-3 mb-2">{event.title}</h3>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                    <i className="fas fa-calendar-alt"></i>
                    <span>{new Date(event.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    {event.pdfFile ? (
                      <a href={`${API_URL.replace('/api', '')}/${event.pdfFile}`} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline flex items-center gap-2 text-sm">
                        <i className="fas fa-file-pdf"></i>
                        View PDF
                      </a>
                    ) : (
                      <span className="text-gray-400 text-xs">No PDF</span>
                    )}
                    <button onClick={() => handleShare(event)} className="text-gray-500 hover:text-primary transition-colors">
                      <i className="fas fa-share-alt"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
