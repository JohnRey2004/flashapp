import { useState, useRef, useEffect } from 'react'
import {
  ArrowLeft, Plus, Trash2, GripVertical, Check, X,
  Pencil, ChevronDown, ChevronUp, BookOpen, Settings
} from 'lucide-react'
import DeckModal from './DeckModal'

export default function EditView({ deck, onBack, onStudy, onUpdateDeck, onAddCard, onUpdateCard, onDeleteCard, DECK_COLORS }) {
  const [showDeckModal, setShowDeckModal] = useState(false)
  const [editingCardId, setEditingCardId] = useState(null)
  const [dragIndex, setDragIndex] = useState(null)

  const handleAddCard = () => {
    const id = onAddCard(deck.id)
    setEditingCardId(id)
  }

  const handleSaveDeck = (title, description, color) => {
    onUpdateDeck(deck.id, { title, description, color })
    setShowDeckModal(false)
  }

  return (
    <div className="relative z-10 max-w-3xl mx-auto px-6 py-10 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button className="btn-ghost p-2.5 rounded-xl" onClick={onBack}>
          <ArrowLeft size={18} />
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full shrink-0" style={{ background: deck.color }} />
            <h1 className="font-syne font-bold text-xl text-white truncate">{deck.title}</h1>
          </div>
          {deck.description && (
            <p className="text-muted text-sm mt-0.5 truncate">{deck.description}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-ghost gap-2 rounded-xl" onClick={() => setShowDeckModal(true)}>
            <Settings size={15} />
            <span className="text-sm hidden sm:inline">Settings</span>
          </button>
          <button
            className="btn-primary rounded-xl"
            onClick={onStudy}
            disabled={deck.cards.length === 0}
            style={{ opacity: deck.cards.length === 0 ? 0.4 : 1, cursor: deck.cards.length === 0 ? 'not-allowed' : 'pointer' }}
          >
            <BookOpen size={15} />
            <span className="hidden sm:inline">Study</span>
          </button>
        </div>
      </div>

      {/* Card count */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-muted">{deck.cards.length} card{deck.cards.length !== 1 ? 's' : ''}</span>
        <button className="btn-primary py-2 px-4 rounded-xl text-sm" onClick={handleAddCard}>
          <Plus size={15} />
          Add Card
        </button>
      </div>

      {/* Cards list */}
      {deck.cards.length === 0 ? (
        <EmptyCards onAdd={handleAddCard} />
      ) : (
        <div className="flex flex-col gap-3">
          {deck.cards.map((card, i) => (
            <CardRow
              key={card.id}
              card={card}
              index={i}
              total={deck.cards.length}
              isEditing={editingCardId === card.id}
              onEdit={() => setEditingCardId(card.id)}
              onDone={() => setEditingCardId(null)}
              onUpdate={(patch) => onUpdateCard(deck.id, card.id, patch)}
              onDelete={() => {
                onDeleteCard(deck.id, card.id)
                if (editingCardId === card.id) setEditingCardId(null)
              }}
            />
          ))}
        </div>
      )}

      {/* Bottom add btn */}
      {deck.cards.length > 0 && (
        <button
          className="mt-4 w-full btn-outline justify-center py-3 rounded-xl text-sm border-dashed"
          onClick={handleAddCard}
        >
          <Plus size={15} />
          Add another card
        </button>
      )}

      {showDeckModal && (
        <DeckModal
          deck={deck}
          DECK_COLORS={DECK_COLORS}
          onSave={handleSaveDeck}
          onClose={() => setShowDeckModal(false)}
        />
      )}
    </div>
  )
}

function CardRow({ card, index, total, isEditing, onEdit, onDone, onUpdate, onDelete }) {
  const [question, setQuestion] = useState(card.question)
  const [answer, setAnswer] = useState(card.answer)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const questionRef = useRef(null)

  useEffect(() => {
    if (isEditing) {
      questionRef.current?.focus()
    }
  }, [isEditing])

  const handleSave = () => {
    onUpdate({ question: question.trim(), answer: answer.trim() })
    onDone()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setQuestion(card.question)
      setAnswer(card.answer)
      onDone()
    }
  }

  if (isEditing) {
    return (
      <div
        className="card p-5 border-accent/50 animate-slideUp"
        style={{ animationDelay: '0ms', opacity: 1 }}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-semibold text-accent uppercase tracking-wider">Card {index + 1}</span>
          <div className="flex gap-2">
            <button className="btn-ghost py-1.5 px-3 rounded-lg text-sm" onClick={() => { setQuestion(card.question); setAnswer(card.answer); onDone() }}>
              <X size={13} /> Cancel
            </button>
            <button className="btn-primary py-1.5 px-3 rounded-lg text-sm" onClick={handleSave}>
              <Check size={13} /> Save
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-muted mb-1.5 block font-medium">Question</label>
            <textarea
              ref={questionRef}
              className="input"
              rows={4}
              placeholder="Enter question..."
              value={question}
              onChange={e => setQuestion(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div>
            <label className="text-xs text-muted mb-1.5 block font-medium">Answer</label>
            <textarea
              className="input"
              rows={4}
              placeholder="Enter answer..."
              value={answer}
              onChange={e => setAnswer(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className="card p-4 flex items-start gap-3 group hover:border-white/20 transition-all duration-200 animate-slideUp"
      style={{ animationDelay: `${index * 40}ms`, opacity: 0 }}
    >
      <div className="flex items-center gap-2 mt-0.5">
        <GripVertical size={16} className="text-border group-hover:text-muted transition-colors cursor-grab" />
        <span className="text-xs text-muted font-mono w-5 text-center">{index + 1}</span>
      </div>

      <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <p className="text-xs text-muted mb-1">Question</p>
          <p className="text-sm text-white leading-relaxed line-clamp-2">
            {card.question || <span className="italic text-muted">No question set</span>}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted mb-1">Answer</p>
          <p className="text-sm text-white leading-relaxed line-clamp-2">
            {card.answer || <span className="italic text-muted">No answer set</span>}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        {confirmDelete ? (
          <div className="flex items-center gap-1 animate-fadeIn">
            <button className="text-xs text-red-400 hover:text-red-300 px-2 py-1 rounded" onClick={onDelete}>Delete</button>
            <button className="text-xs text-muted hover:text-white px-2 py-1 rounded" onClick={() => setConfirmDelete(false)}>
              <X size={13} />
            </button>
          </div>
        ) : (
          <>
            <button className="btn-ghost p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" onClick={onEdit}>
              <Pencil size={14} />
            </button>
            <button className="btn-danger p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => setConfirmDelete(true)}>
              <Trash2 size={14} />
            </button>
          </>
        )}
      </div>
    </div>
  )
}

function EmptyCards({ onAdd }) {
  return (
    <div className="card border-dashed flex flex-col items-center justify-center py-16 gap-4">
      <div className="w-16 h-16 rounded-2xl bg-surface2 flex items-center justify-center">
        <Plus size={28} className="text-muted" />
      </div>
      <div className="text-center">
        <p className="text-white font-syne font-semibold mb-1">No cards yet</p>
        <p className="text-muted text-sm">Add your first flashcard to get started</p>
      </div>
      <button className="btn-primary px-6" onClick={onAdd}>
        <Plus size={15} />
        Add First Card
      </button>
    </div>
  )
}
