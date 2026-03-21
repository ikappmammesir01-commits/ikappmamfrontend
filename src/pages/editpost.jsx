// pages/editpost.jsx
import { useState, useContext, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Editor from '../components/editor'
import { PostContext } from '../context/postcontext'
import toast from 'react-hot-toast'

export default function EditPost() {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [category, setCategory] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState([])
  const [showPlaceholder, setShowPlaceholder] = useState(false)
  const [editorInstance, setEditorInstance] = useState(null)

  const { id } = useParams()
  const { getPost, updatePost } = useContext(PostContext)
  const navigate = useNavigate()

  // Ambil post dari context atau backend
  useEffect(() => {
    const postFromContext = getPost(id)
    console.log('DEBUG: postFromContext', postFromContext)

    if (postFromContext) {
      setTitle(postFromContext.title)
      setAuthor(postFromContext.author || '')
      setCategory(postFromContext.tags?.join(', ') || '') // tags dijadikan category bebas
      setContent(postFromContext.content || '')
      setTags(postFromContext.tags || [])
      setShowPlaceholder(postFromContext.content === '' || postFromContext.content === '<p></p>')
      console.log('DEBUG: Loaded from context ->', postFromContext)
    } else {
      // fetch dari backend
      const fetchPost = async () => {
        try {
          const backendURL = import.meta.env.VITE_API_URL // taruh di atas file

          const res = await fetch(`${backendURL}/posts/${id}`, {
            credentials: "include"
          })
          if (!res.ok) throw new Error('Post not found')
          const data = await res.json()
          console.log('DEBUG: Loaded from backend ->', data)

          setTitle(data.title)
          setAuthor(data.author || '')
          setCategory(data.tags?.join(', ') || '')
          setContent(data.content || '')
          setTags(data.tags || [])
          setShowPlaceholder(data.content === '' || data.content === '<p></p>')
        } catch (error) {
          console.error('DEBUG: Error fetching post', error)
          toast.error('Artikel tidak ditemukan')
          navigate('/posts')
        }
      }
      fetchPost()
    }
  }, [id, getPost, navigate])

  const handleContentChange = (newContent) => {
    setContent(newContent)
    setShowPlaceholder(newContent === '' || newContent === '<p></p>')
  }

  const handleSave = async () => {
    console.log('DEBUG: Saving post', { title, author, category, content, tags })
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
      const oldPost = getPost(id) || {}
      await updatePost(id, {
        title: title.trim(),
        author: author.trim(),
        category: category.trim(), // category bebas
        content,
        tags: category.split(',').map((t) => t.trim()), // simpan tags sesuai input category
        status: oldPost.status || 'published',
        slug: oldPost.slug || ''
      })
      toast.success('Artikel berhasil diperbarui!')
      navigate('/posts')
    } catch (error) {
      console.error('DEBUG: Error updating post', error)
      toast.error('Gagal memperbarui artikel')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">Edit Post</h1>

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

        {/* Category bebas & Tags */}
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
            onChange={(html) => {
              console.log('📝 Editor change (SAFE)')
              setContent(html)
              setShowPlaceholder(html === '' || html === '<p></p>')
            }}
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