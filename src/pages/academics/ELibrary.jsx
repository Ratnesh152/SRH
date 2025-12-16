import { useState, useEffect } from 'react'
import { API_URL } from '../../config'

export default function ELibrary() {
  const [books, setBooks] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [selectedBook, setSelectedBook] = useState(null)

  useEffect(() => {
    fetchBooks()
    fetchCategories()
  }, [selectedCategory, searchTerm])

  const fetchBooks = async () => {
    try {
      const token = localStorage.getItem('token') || localStorage.getItem('token_student') || localStorage.getItem('token_faculty') || localStorage.getItem('token_hr')
      const params = new URLSearchParams()
      if (selectedCategory) params.append('category', selectedCategory)
      if (searchTerm) params.append('search', searchTerm)

      const res = await fetch(`${API_URL}/books?${params}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      setBooks(data)
    } catch (error) {
      console.error('Error fetching books:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem('token') || localStorage.getItem('token_student') || localStorage.getItem('token_faculty') || localStorage.getItem('token_hr')
      const res = await fetch(`${API_URL}/books/meta/categories`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      setCategories(data)
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const handleDownload = (book) => {
    const token = localStorage.getItem('token') || localStorage.getItem('token_student') || localStorage.getItem('token_faculty') || localStorage.getItem('token_hr')
    window.open(`${API_URL.replace('/api', '')}/${book.file}?token=${token}`, '_blank')
  }

  return (
    <section className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <div className="section-header">
          <h2>E-Library</h2>
          <p>Access digital books and resources anytime, anywhere</p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                <input
                  type="text"
                  placeholder="Search by title or author..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary"
              >
                <option value="">All Categories</option>
                {categories.map((cat, idx) => (
                  <option key={idx} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Books Grid */}
        {loading ? (
          <div className="text-center py-12">
            <i className="fas fa-spinner fa-spin text-4xl text-primary"></i>
            <p className="mt-4 text-gray-600">Loading books...</p>
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <i className="fas fa-book-open text-6xl text-gray-300 mb-4"></i>
            <p className="text-gray-600">No books found</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book) => (
              <div key={book._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  {book.coverImage ? (
                    <img src={`${API_URL.replace('/api', '')}/${book.coverImage}`} alt={book.title} className="h-full w-full object-cover" />
                  ) : (
                    <i className="fas fa-book text-6xl text-primary/30"></i>
                  )}
                </div>
                <div className="p-4">
                  <div className="mb-2">
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">{book.category}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-1 line-clamp-2">{book.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">by {book.author}</p>
                  {book.description && (
                    <p className="text-sm text-gray-500 mb-3 line-clamp-2">{book.description}</p>
                  )}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedBook(book)}
                      className="flex-1 bg-primary text-white py-2 rounded hover:bg-primary/90 transition text-sm"
                    >
                      <i className="fas fa-eye mr-2"></i>View
                    </button>
                    {book.file && (
                      <button
                        onClick={() => handleDownload(book)}
                        className="flex-1 bg-accent text-white py-2 rounded hover:bg-accent/90 transition text-sm"
                      >
                        <i className="fas fa-download mr-2"></i>Download
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Book Detail Modal */}
        {selectedBook && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedBook(null)}>
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-bold">{selectedBook.title}</h2>
                  <button onClick={() => setSelectedBook(null)} className="text-gray-500 hover:text-gray-700">
                    <i className="fas fa-times text-xl"></i>
                  </button>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="md:col-span-1">
                    <div className="h-64 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center">
                      {selectedBook.coverImage ? (
                        <img src={`${API_URL.replace('/api', '')}/${selectedBook.coverImage}`} alt={selectedBook.title} className="h-full w-full object-cover rounded-lg" />
                      ) : (
                        <i className="fas fa-book text-6xl text-primary/30"></i>
                      )}
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <div className="space-y-3">
                      <div>
                        <span className="text-sm font-semibold text-gray-600">Author:</span>
                        <p className="text-gray-800">{selectedBook.author}</p>
                      </div>
                      <div>
                        <span className="text-sm font-semibold text-gray-600">Category:</span>
                        <p className="text-gray-800">{selectedBook.category}</p>
                      </div>
                      {selectedBook.isbn && (
                        <div>
                          <span className="text-sm font-semibold text-gray-600">ISBN:</span>
                          <p className="text-gray-800">{selectedBook.isbn}</p>
                        </div>
                      )}
                      {selectedBook.publisher && (
                        <div>
                          <span className="text-sm font-semibold text-gray-600">Publisher:</span>
                          <p className="text-gray-800">{selectedBook.publisher}</p>
                        </div>
                      )}
                      {selectedBook.year && (
                        <div>
                          <span className="text-sm font-semibold text-gray-600">Year:</span>
                          <p className="text-gray-800">{selectedBook.year}</p>
                        </div>
                      )}
                      {selectedBook.description && (
                        <div>
                          <span className="text-sm font-semibold text-gray-600">Description:</span>
                          <p className="text-gray-800">{selectedBook.description}</p>
                        </div>
                      )}
                    </div>
                    {selectedBook.file && (
                      <button
                        onClick={() => handleDownload(selectedBook)}
                        className="w-full mt-6 bg-primary text-white py-3 rounded-lg hover:bg-primary/90 transition"
                      >
                        <i className="fas fa-download mr-2"></i>Download Book
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
