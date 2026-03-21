import { useState } from 'react'
import ImageModal from './imagemodal'

export default function Toolbar({ editor }) {
  const [showImageModal, setShowImageModal] = useState(false)

  if (!editor) return null

  const handleInsertImage = ({ src, width }) => {
    editor
      .chain()
      .focus()
      .insertContent({
        type: 'image',
        attrs: {
          src: src,
          alt: 'article-image',
          style: `width: ${width}px; margin: 0 auto; display: block;`,
        },
      })
      .run()
    setShowImageModal(false)
  }

  return (
    <>
      <div className="sticky top-0 z-50 flex gap-2 mb-4 p-2 border border-gray-200 rounded-lg bg-gray-50 flex-wrap items-center">
        {/* Undo Redo */}
        <button
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          title="Undo"
          className="p-2 hover:bg-gray-200 rounded disabled:opacity-50"
        >
          ↶
        </button>

        <button
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          title="Redo"
          className="p-2 hover:bg-gray-200 rounded disabled:opacity-50"
        >
          ↷
        </button>

        <div className="border-l border-gray-300 h-6"></div>

        {/* Text Format */}
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={`px-3 py-1 rounded text-lg font-bold ${
            editor.isActive('heading', { level: 1 })
              ? 'bg-blue-500 text-white'
              : 'bg-white border border-gray-300 hover:bg-gray-100'
          }`}
          title="Heading 1"
        >
          H1
        </button>

        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`px-3 py-1 rounded text-lg font-bold ${
            editor.isActive('heading', { level: 2 })
              ? 'bg-blue-500 text-white'
              : 'bg-white border border-gray-300 hover:bg-gray-100'
          }`}
          title="Heading 2"
        >
          H2
        </button>

        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`px-3 py-1 rounded font-bold ${
            editor.isActive('bold')
              ? 'bg-blue-500 text-white'
              : 'bg-white border border-gray-300 hover:bg-gray-100'
          }`}
          title="Bold"
        >
          B
        </button>

        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`px-3 py-1 rounded italic ${
            editor.isActive('italic')
              ? 'bg-blue-500 text-white'
              : 'bg-white border border-gray-300 hover:bg-gray-100'
          }`}
          title="Italic"
        >
          I
        </button>

        <button
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={`px-3 py-1 rounded underline ${
            editor.isActive('underline')
              ? 'bg-blue-500 text-white'
              : 'bg-white border border-gray-300 hover:bg-gray-100'
          }`}
          title="Underline"
        >
          U
        </button>

        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={`px-3 py-1 rounded line-through ${
            editor.isActive('strike')
              ? 'bg-blue-500 text-white'
              : 'bg-white border border-gray-300 hover:bg-gray-100'
          }`}
          title="Strikethrough"
        >
          S
        </button>

        <div className="border-l border-gray-300 h-6"></div>

        {/* Lists */}
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`px-3 py-1 rounded ${
            editor.isActive('bulletList')
              ? 'bg-blue-500 text-white'
              : 'bg-white border border-gray-300 hover:bg-gray-100'
          }`}
          title="Bullet List"
        >
          • List
        </button>

        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`px-3 py-1 rounded ${
            editor.isActive('orderedList')
              ? 'bg-blue-500 text-white'
              : 'bg-white border border-gray-300 hover:bg-gray-100'
          }`}
          title="Ordered List"
        >
          1. List
        </button>

        <div className="border-l border-gray-300 h-6"></div>

        {/* Alignment */}
        <button
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          className={`px-3 py-1 rounded ${
            editor.isActive({ textAlign: 'left' })
              ? 'bg-blue-500 text-white'
              : 'bg-white border border-gray-300 hover:bg-gray-100'
          }`}
          title="Left Align"
        >
          ←
        </button>

        <button
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          className={`px-3 py-1 rounded ${
            editor.isActive({ textAlign: 'center' })
              ? 'bg-blue-500 text-white'
              : 'bg-white border border-gray-300 hover:bg-gray-100'
          }`}
          title="Center Align"
        >
          ↔
        </button>

        <button
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          className={`px-3 py-1 rounded ${
            editor.isActive({ textAlign: 'right' })
              ? 'bg-blue-500 text-white'
              : 'bg-white border border-gray-300 hover:bg-gray-100'
          }`}
          title="Right Align"
        >
          →
        </button>

        <div className="border-l border-gray-300 h-6"></div>

        {/* Image */}
        <button
          onClick={() => setShowImageModal(true)}
          className="px-3 py-1 rounded bg-white border border-gray-300 hover:bg-gray-100"
          title="Insert Image"
        >
          🖼️ Image
        </button>

        {/* Link */}
        <button
          onClick={() => {
            const url = window.prompt('Enter URL:')
            if (url) {
              editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
            }
          }}
          className={`px-3 py-1 rounded ${
            editor.isActive('link')
              ? 'bg-blue-500 text-white'
              : 'bg-white border border-gray-300 hover:bg-gray-100'
          }`}
          title="Insert Link"
        >
          🔗 Link
        </button>
      </div>

      <ImageModal
        isOpen={showImageModal}
        onClose={() => setShowImageModal(false)}
        onInsert={handleInsertImage}
      />
    </>
  )
}
