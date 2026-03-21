import { useState } from 'react'
import { useImageUpload } from '../hooks/useimageupload'
import toast from 'react-hot-toast'

export default function ImageModal({ isOpen, onClose, onInsert }) {
  const [imageUrl, setImageUrl] = useState('')
  const [imageWidth, setImageWidth] = useState(400)
  const [activeTab, setActiveTab] = useState('url') // 'url' atau 'upload'
  const { uploadFromFile, validateImageUrl, loading } = useImageUpload()

  const handleInsertFromUrl = async () => {
    if (!imageUrl.trim()) {
      toast.error('Masukkan URL gambar')
      return
    }

    try {
      await validateImageUrl(imageUrl)
      onInsert({ src: imageUrl, width: imageWidth })
      resetForm()
    } catch {
      toast.error('URL gambar tidak valid')
    }
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    try {
      const base64 = await uploadFromFile(file)
      onInsert({ src: base64, width: imageWidth })
      resetForm()
    } catch {
      toast.error('Gagal upload gambar')
    }
  }

  const resetForm = () => {
    setImageUrl('')
    setImageWidth(400)
    setActiveTab('url')
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full">
        <h2 className="text-xl font-bold mb-4">Tambah Gambar</h2>

        {/* Tab */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setActiveTab('url')}
            className={`flex-1 py-2 px-4 rounded ${
              activeTab === 'url'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            Dari Link
          </button>
          <button
            onClick={() => setActiveTab('upload')}
            className={`flex-1 py-2 px-4 rounded ${
              activeTab === 'upload'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            Upload
          </button>
        </div>

        {/* Content */}
        {activeTab === 'url' ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">URL Gambar</label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://example.com/image.jpg"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Lebar Gambar: {imageWidth}px
              </label>
              <input
                type="range"
                min="100"
                max="800"
                value={imageWidth}
                onChange={(e) => setImageWidth(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <button
              onClick={handleInsertFromUrl}
              disabled={loading}
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:opacity-50"
            >
              {loading ? 'Loading...' : 'Masukkan Gambar'}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Upload Gambar</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                disabled={loading}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Lebar Gambar: {imageWidth}px
              </label>
              <input
                type="range"
                min="100"
                max="800"
                value={imageWidth}
                onChange={(e) => setImageWidth(parseInt(e.target.value))}
                className="w-full"
              />
            </div>

            <p className="text-sm text-gray-500">
              Pilih file terlebih dahulu, ukuran akan disesuaikan otomatis
            </p>
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-2 mt-6">
          <button
            onClick={resetForm}
            className="flex-1 bg-gray-300 text-gray-700 py-2 rounded hover:bg-gray-400"
          >
            Batal
          </button>
        </div>
      </div>
    </div>
  )
}
