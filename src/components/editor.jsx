// components/editor.jsx
import { useEffect, useRef } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import TextAlign from '@tiptap/extension-text-align'
import { ResizableImage } from '../extensions/resizableimage'
import Toolbar from './toolbar'
import '../styles/editor.css'
import { EditorState } from '@tiptap/pm/state'
import { DOMParser } from '@tiptap/pm/model'

export default function Editor({ initialContent = '', onChange, onEditorReady }) {
  const isContentSet = useRef(false)
  const debounceRef = useRef(null)

  console.log('🔥 Editor render')

  const editor = useEditor(
    {
      extensions: [
        StarterKit.configure({
          link: false,
          underline: false, // 🔥 pastikan gak duplicate
        }),
        Link.configure({ openOnClick: false }),
        ResizableImage.configure({
          allowBase64: false,
        }),
        TextAlign.configure({ types: ['heading', 'paragraph'] }),
      ],

      content: '', // 🔥 kosong dulu

      onCreate: ({ editor }) => {
        console.log('✅ Editor CREATED')
      },

      onUpdate: ({ editor }) => {
        console.log('✏️ onUpdate triggered')

        // 🔥 debounce biar parent gak spam render
        if (debounceRef.current) clearTimeout(debounceRef.current)

        debounceRef.current = setTimeout(() => {
          const html = editor.getHTML()
          console.log('📦 SEND TO PARENT:', html.slice(0, 100))

          if (onChange) onChange(html)
        }, 300)
      },
    },
    [] // 🔥 SUPER PENTING → biar editor gak recreate
  )

  // 🔥 SET INITIAL CONTENT SEKALI + RESET HISTORY
useEffect(() => {
  if (!editor) {
    console.log('⏳ Editor belum siap')
    return
  }

  if (!initialContent) {
    console.log('⚠️ initialContent kosong')
    return
  }

  if (isContentSet.current) {
    console.log('⛔ Content sudah pernah diset, skip')
    return
  }

  console.log('🚀 SET INITIAL CONTENT (NO HISTORY)')

  const element = document.createElement('div')
  element.innerHTML = initialContent

  const doc = DOMParser.fromSchema(editor.schema).parse(element)

  const newState = EditorState.create({
    doc,
    plugins: editor.state.plugins,
  })

  editor.view.updateState(newState)

  isContentSet.current = true

  if (onEditorReady) {
    console.log('📢 Kirim editor ke parent')
    onEditorReady(editor)
  }

}, [editor, initialContent, onEditorReady])

  // 🔥 MONITOR UNDO / REDO
  useEffect(() => {
    if (!editor) return

    const logHistory = () => {
      console.log('↩️ UNDO AVAILABLE:', editor.can().undo())
      console.log('↪️ REDO AVAILABLE:', editor.can().redo())
    }

    editor.on('update', logHistory)

    return () => {
      editor.off('update', logHistory)
    }
  }, [editor])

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