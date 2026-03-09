import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import { ResizableImage } from '../extensions/resizableimage'
import Toolbar from './toolbar'
import '../styles/editor.css'

export default function Editor({ initialContent = '', onChange }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      ResizableImage.configure({
        allowBase64: true,
      }),
      Link.configure({
        openOnClick: false,
      }),
      Underline,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
    ],
    content: initialContent,
    onUpdate: ({ editor }) => {
      if (onChange) {
        onChange(editor.getHTML())
      }
    },
  })

  if (!editor) return null

  return (
    <div>
      <Toolbar editor={editor} />
      <EditorContent
        editor={editor}
        className="editor-content border border-gray-300 rounded-lg p-6 min-h-96 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      />
    </div>
  )
}