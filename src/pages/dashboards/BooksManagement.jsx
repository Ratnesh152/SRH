import { useState, useEffect } from 'react'
import { API_URL } from '../../config'

export default function BooksManagement() {
  const [books, setBooks] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingBook, setEditingBook] = useState(null)
  const [formData, setFormData] = useState({
    title: '', author: '', category: '', isbn: '', publisher: '', year: '',
    description: ''
  })
  const [files, setFiles] = useState({ file: null, coverImage: null })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    try {
      const token = localStorage.getItem('token_hr') || localStorage.getItem('token')
      const res = await fetch(`${API_URL}/books`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      setBooks(data)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    const token = localStorage.getItem('token_hr') || localStorage.getItem('token')
    const form = new FormData()
    
    Object.keys(formData).forEach(key => form.append(key, formData[key]))
    if (files.file) form.append('file', files.file)
    if (files.coverImage) form.append('coverImage', files.coverImage)

    try {
      const url = editingBook ? `${API_URL}/books/${editingBook._id}` : `${API_URL}/books`
      const res = await fetch(url, {
        method: editingBook ? 'PUT' : 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: form
      })

      if (res.ok) {
        alert(editingBook ? 'Book updated successfully!' : 'Book added successfully!')
        fetchBooks()
        resetForm()
      } else {
        const data = await res.json()
        setError(data.message || 'Failed to save book')
      }
    } catch (error) {
      setError('Error: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this book?')) return
    
    try {
      const token = localStorage.getItem('token_hr') || localStorage.getItem('token')
      await fetch(`${API_URL}/books/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchBooks()
    } catch (error) {
      console.error('Error:', error)
    }
  }

  const handleEdit = (book) => {
    setEditingBook(book)
    setFormData({
      title: book.title, author: book.author, category: book.category,
      isbn: book.isbn || '', publisher: book.publisher || '', year: book.year || '',
      description: book.description || ''
    })
    setShowForm(true)
  }

  const resetForm = () => {
    setFormData({ title: '', author: '', category: '', isbn: '', publisher: '', year: '', description: '' })
    setFiles({ file: null, coverImage: null })
    setEditingBook(null)
    setShowForm(false)
    // Reset file inputs
    const fileInputs = document.querySelectorAll('input[type="file"]')
    fileInputs.forEach(input => input.value = '')
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Books Management</h2>
        <button onClick={() => setShowForm(!showForm)} className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90">
          <i className={`fas fa-${showForm ? 'times' : 'plus'} mr-2`}></i>
          {showForm ? 'Cancel' : 'Add Book'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h3 className="text-xl font-bold mb-4">{editingBook ? 'Edit' : 'Add'} Book</h3>
          {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}
          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
            <input type="text" placeholder="Title *" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="border p-2 rounded" required />
            <input type="text" placeholder="Author *" value={formData.author} onChange={(e) => setFormData({...formData, author: e.target.value})} className="border p-2 rounded" required />
            <input type="text" placeholder="Category *" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="border p-2 rounded" required />
            <input type="text" placeholder="ISBN" value={formData.isbn} onChange={(e) => setFormData({...formData, isbn: e.target.value})} className="border p-2 rounded" />
            <input type="text" placeholder="Publisher" value={formData.publisher} onChange={(e) => setFormData({...formData, publisher: e.target.value})} className="border p-2 rounded" />
            <input type="text" placeholder="Year" value={formData.year} onChange={(e) => setFormData({...formData, year: e.target.value})} className="border p-2 rounded" />
            <div>
              <label className="block text-sm mb-1">Book File (PDF) {!editingBook && '*'}</label>
              <input type="file" accept=".pdf" onChange={(e) => setFiles({...files, file: e.target.files[0]})} className="border p-2 rounded w-full" required={!editingBook} />
            </div>
            <div>
              <label className="block text-sm mb-1">Cover Image</label>
              <input type="file" accept="image/*" onChange={(e) => setFiles({...files, coverImage: e.target.files[0]})} className="border p-2 rounded w-full" />
            </div>
            <textarea placeholder="Description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="border p-2 rounded md:col-span-2" rows="3"></textarea>
            <div className="md:col-span-2 flex gap-2">
              <button type="submit" disabled={loading} className="bg-primary text-white px-6 py-2 rounded hover:bg-primary/90 disabled:opacity-50">
                {loading ? <><i className="fas fa-spinner fa-spin mr-2"></i>Saving...</> : <><i className="fas fa-save mr-2"></i>Save</>}
              </button>
              <button type="button" onClick={resetForm} disabled={loading} className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600 disabled:opacity-50">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Author</th>
              <th className="px-4 py-3 text-left">Category</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book._id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3">{book.title}</td>
                <td className="px-4 py-3">{book.author}</td>
                <td className="px-4 py-3">{book.category}</td>
                <td className="px-4 py-3">
                  <button onClick={() => handleEdit(book)} className="text-blue-600 hover:text-blue-800 mr-3">
                    <i className="fas fa-edit"></i>
                  </button>
                  <button onClick={() => handleDelete(book._id)} className="text-red-600 hover:text-red-800">
                    <i className="fas fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
