import { useState, useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function DeckModal({ deck, DECK_COLORS, onSave, onClose }) {
  const [title, setTitle] = useState(deck?.title || '')
  const [desc, setDesc] = useState(deck?.description || '')
  const [color, setColor] = useState(deck?.color || DECK_COLORS[0])
  const titleRef = useRef(null)

  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  const handleSave = () => {
    if (!title.trim()) return
    onSave(title.trim(), desc.trim(), color)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) handleSave()
    if (e.key === 'Escape') onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="card w-full max-w-md p-6 animate-slideUp shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-syne font-bold text-white text-lg">
            {deck ? 'Edit Deck' : 'New Deck'}
          </h3>
          <button className="btn-ghost p-2 rounded-lg" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        {/* Fields */}
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-xs text-muted font-medium mb-1.5 block">Title *</label>
            <input
              ref={titleRef}
              className="input"
              placeholder="e.g. Biology Chapter 3"
              value={title}
              onChange={e => setTitle(e.target.value)}
              onKeyDown={handleKey}
            />
          </div>

          <div>
            <label className="text-xs text-muted font-medium mb-1.5 block">Description</label>
            <textarea
              className="input resize-none"
              placeholder="What's this deck about?"
              rows={3}
              value={desc}
              onChange={e => setDesc(e.target.value)}
            />
          </div>

          <div>
            <label className="text-xs text-muted font-medium mb-2 block">Color</label>
            <div className="flex gap-2 flex-wrap">
              {DECK_COLORS.map(c => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className="w-8 h-8 rounded-full transition-all duration-200"
                  style={{
                    background: c,
                    transform: color === c ? 'scale(1.25)' : 'scale(1)',
                    outline: color === c ? `2px solid ${c}` : 'none',
                    outlineOffset: '3px',
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-7">
          <button className="btn-ghost flex-1 justify-center rounded-xl" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn-primary flex-1 justify-center rounded-xl"
            onClick={handleSave}
            disabled={!title.trim()}
            style={{ opacity: !title.trim() ? 0.5 : 1 }}
          >
            {deck ? 'Save Changes' : 'Create Deck'}
          </button>
        </div>
      </div>
    </div>
  )
}
