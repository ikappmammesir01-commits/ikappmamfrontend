// pages/createpost.jsx
import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import Editor from '../components/editor'
import { PostContext } from '../context/postcontext'
import toast from 'react-hot-toast'

export default function CreatePost() {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [category, setCategory] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState([])
  const [showPlaceholder, setShowPlaceholder] = useState(true)

  const { addPost } = useContext(PostContext)
  const navigate = useNavigate()

  const handleContentChange = (newContent) => {
    setContent(newContent)
    setShowPlaceholder(newContent === '' || newContent === '<p></p>')
  }

  const handleSave = async () => {
  console.log('DEBUG: Creating post ', { title, author, category, content, tags })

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
    await addPost({
      title: title.trim(),
      author: author.trim(),
      content,
      tags: category.split(',').map((t) => t.trim()), // category dijadikan tags
      status: 'published', // default status
      slug: '' // bisa di-generate server
    })
    toast.success('Artikel berhasil dibuat!')
    navigate('/posts')
  } catch (error) {
    console.error('DEBUG: Error creating post', error)
    toast.error('Gagal membuat artikel')
  }
}

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Buat Artikel Baru</h1>

        {/* Title */}
        <input
          type="text"
          placeholder="Judul artikel kamu"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full text-2xl font-semibold mb-4 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Author */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Nama penulis"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Category / Tags */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">
            Tags / Kategori (pisahkan dengan koma)
          </label>
          <input
            type="text"
            placeholder="Contoh: Sejarah, IKAPPMAMM, Mesir"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Editor */}
        <div className="relative">
          <Editor
            initialContent={content}
            onChange={handleContentChange}
          />

          {showPlaceholder && (
            <div className="absolute top-6 left-6 pointer-events-none text-gray-300 text-lg">
              Mulai menulis artikel...
            </div>
          )}
        </div>

        {/* Tombol Save / Cancel */}
        <div className="mt-6 flex gap-4">
          <button
            onClick={handleSave}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 font-semibold"
          >
            Buat Artikel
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