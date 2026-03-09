import { useState, useContext, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Editor from '../components/editor'
import { PostContext } from '../context/postcontext'
import toast from 'react-hot-toast'

export default function EditPost() {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [category, setCategory] = useState('Technology')
  const [content, setContent] = useState('')
  const [showPlaceholder, setShowPlaceholder] = useState(false)
  const { id } = useParams()
  const { getPost, updatePost } = useContext(PostContext)
  const navigate = useNavigate()

  const categories = [
    'Technology',
    'Lifestyle',
    'Business',
    'Health',
    'Education',
    'Entertainment',
    'Travel',
    'Food',
  ]

  useEffect(() => {
    const post = getPost(parseInt(id))
    if (post) {
      setTitle(post.title)
      setAuthor(post.author || '')
      setCategory(post.category || 'Technology')
      setContent(post.content)
      // Set placeholder false karena ada content
      setShowPlaceholder(post.content === '' || post.content === '<p></p>')
    } else {
      toast.error('Artikel tidak ditemukan')
      navigate('/posts')
    }
  }, [id, getPost, navigate])

  const handleContentChange = (newContent) => {
    setContent(newContent)
    const isEmpty = newContent === '' || newContent === '<p></p>'
    setShowPlaceholder(isEmpty)
  }

  const handleSave = () => {
    if (!title.trim()) {
      toast.error('Judul tidak boleh kosong')
      return
    }

    if (!author.trim()) {
      toast.error('Penulis tidak boleh kosong')
      return
    }

    if (!content.trim() || content === '<p></p>') {
      toast.error('Konten tidak boleh kosong')
      return
    }

    try {
      updatePost(parseInt(id), {
        title: title.trim(),
        author: author.trim(),
        category,
        content,
      })
      toast.success('Artikel berhasil diperbarui!')
      navigate('/posts')
    } catch (error) {
      toast.error('Gagal memperbarui artikel')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Edit Post</h1>

        {/* Title Input */}
        <input
          type="text"
          placeholder="Judul artikel kamu"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full text-2xl font-semibold mb-4 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Author and Category */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <input
            type="text"
            placeholder="Nama penulis"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Editor dengan placeholder */}
        <div className="relative">
          <Editor 
            initialContent={content} 
            onChange={handleContentChange}
          />
          {showPlaceholder && (
            <div className="absolute top-24 left-10 pointer-events-none text-gray-400 text-lg font-mono">
              // Tulis artikelmu disini
            </div>
          )}
        </div>

        {/* Save Button */}
        <div className="mt-6 flex gap-4">
          <button
            onClick={handleSave}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 font-semibold"
          >
            Update Article
          </button>
          <button
            onClick={() => navigate('/posts')}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 font-semibold"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}