import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { PostContext } from '../context/postcontext'
import toast from 'react-hot-toast'

// 🔹 Ambil backendURL dari env
const backendURL = import.meta.env.VITE_API_URL

export default function PostList() {
  const { posts, deletePost } = useContext(PostContext)
  const navigate = useNavigate()

  const getThumbnail = (post) => {
    const parser = new DOMParser()
    const doc = parser.parseFromString(post.content, 'text/html')
    const img = doc.querySelector('img')
    
    if (img) return img.src

    const firstLetter = post.title.charAt(0).toUpperCase()
    return firstLetter
  }

  const renderThumbnail = (post) => {
    const thumbnail = getThumbnail(post)
    if (thumbnail.startsWith('http') || thumbnail.startsWith('data:')) {
      return <img src={thumbnail} alt={post.title} className="w-32 h-32 object-cover rounded" />
    }
    return (
      <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center rounded">
        <span className="text-5xl font-bold text-white">{thumbnail}</span>
      </div>
    )
  }

  const handleDelete = (id, title) => {
    if (window.confirm(`Yakin hapus artikel "${title}"?`)) {
      deletePost(id)
      toast.success('Artikel berhasil dihapus')
    }
  }

  const handleEdit = (id) => {
    navigate(`/posts/${id}/edit`)
  }

  // 🔹 Tombol logout diperbaiki
  const handleLogout = async () => {
    try {
      const res = await fetch(`${backendURL}/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      })
      if (!res.ok) throw new Error('Logout gagal')
      localStorage.removeItem('loggedIn')
      toast.success('Logout berhasil')
      navigate('/login')
    } catch (err) {
      console.error(err)
      toast.error('Logout gagal')
    }
  }

  const getPreview = (content) => {
    const text = content.replace(/<[^>]*>/g, '').trim()
    return text.length > 150 ? text.substring(0, 150) + '...' : text
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Articles</h1>
          <div className="flex gap-2">
            <button
              onClick={() => navigate('/posts/create')}
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 font-semibold transition"
            >
              + New Article
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 font-semibold transition"
            >
              Logout
            </button>
          </div>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-600 text-lg mb-4">No articles yet</p>
            <button
              onClick={() => navigate('/posts/create')}
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
            >
              Create First Article
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <div key={post._id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition flex gap-4 p-4">
                <div className="flex-shrink-0">{renderThumbnail(post)}</div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl font-bold text-gray-800 mb-1 line-clamp-2">{post.title}</h2>
                  <div className="flex gap-3 mb-3 text-sm text-gray-600">
                    <span className="font-semibold">By {post.author || 'Anonymous'}</span>
                    <span className="text-gray-400">•</span>
                    <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs font-semibold">
                      {post.category || 'General'}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{getPreview(post.content)}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      {new Date(post.createdAt).toLocaleDateString('id-ID', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(post._id)}
                        className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 font-semibold text-sm transition"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(post._id, post.title)}
                        className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 font-semibold text-sm transition"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}