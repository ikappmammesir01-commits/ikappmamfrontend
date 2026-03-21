import { useState, useRef, useEffect } from 'react'
import { NodeViewWrapper } from '@tiptap/react'

export default function ResizableImageComponent({ node, updateAttributes, selected, editor }) {
  const [isResizing, setIsResizing] = useState(false)
  const [width, setWidth] = useState(node.attrs.width || 400)
  const [height, setHeight] = useState(node.attrs.height || 'auto')
  const containerRef = useRef(null)
  const startXRef = useRef(0)
  const startWidthRef = useRef(0)

  const handleMouseDown = (e) => {
    e.preventDefault()
    setIsResizing(true)
    startXRef.current = e.clientX
    startWidthRef.current = width
  }

  useEffect(() => {
    if (!isResizing) return

    const handleMouseMove = (e) => {
      const diff = e.clientX - startXRef.current
      const newWidth = Math.max(100, startWidthRef.current + diff)
      setWidth(newWidth)
      updateAttributes({ width: newWidth })
    }

    const handleMouseUp = () => {
      setIsResizing(false)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isResizing, updateAttributes])

  const handleDelete = () => {
    if (!editor) return

    if (!editor.state.selection.empty) {
      editor.chain().focus().deleteSelection().run()
    } else {
      editor.chain().focus().deleteNode('image').run()
    }
  }

  return (
    <NodeViewWrapper 
      as="div" 
      className="w-full flex justify-center my-4"  // ← INI YANG PENTING - CENTER
    >
      <div
        ref={containerRef}
        className={`relative inline-block ${selected ? 'ring-2 ring-blue-500' : ''}`}
        style={{ width: `${width}px` }}
      >
        <img
          src={node.attrs.src}
          alt={node.attrs.alt}
          draggable={false}
          className="w-full h-auto rounded cursor-default"
        />

        {selected && (
          <>
            {/* Resize Handle - Bottom Right */}
            <div
              onMouseDown={handleMouseDown}
              className="absolute bottom-0 right-0 w-4 h-4 bg-blue-500 border-2 border-white rounded-sm cursor-se-resize hover:bg-blue-600"
              title="Drag to resize"
            />

            {/* Toolbar */}
            <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-white border border-gray-300 rounded-lg p-2 flex gap-2 shadow-lg">
              {/* Width Display */}
              <span className="text-sm font-semibold text-gray-600 px-2 py-1">
                {width}px
              </span>

              {/* Delete Button */}
              <button
                onClick={handleDelete}
                className="p-1 hover:bg-red-100 rounded text-red-600 font-bold"
                title="Delete image"
              >
                🗑️
              </button>
            </div>

            {/* Corner Handles untuk visual */}
            <div className="absolute top-0 left-0 w-3 h-3 bg-blue-500 border-2 border-white rounded-full pointer-events-none" />
            <div className="absolute top-0 right-0 w-3 h-3 bg-blue-500 border-2 border-white rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-3 h-3 bg-blue-500 border-2 border-white rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-blue-500 border-2 border-white rounded-full pointer-events-none" />
          </>
        )}
      </div>
    </NodeViewWrapper>
  )
}