import { useState } from 'react'
import { Plus, Layers, BookOpen, Pencil, Trash2, ChevronRight, Zap } from 'lucide-react'
import DeckModal from './DeckModal'

export default function HomeView({ decks, onStudy, onEdit, onCreateDeck, onDeleteDeck, DECK_COLORS }) {
  const [showModal, setShowModal] = useState(false)

  const handleCreate = (title, desc, color) => {
    const id = onCreateDeck(title, desc, color)
    setShowModal(false)
    onEdit(id)
  }

  return (
    <div className="relative z-10 max-w-5xl mx-auto px-6 py-10 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Zap size={22} className="text-accent" />
            <span className="font-syne font-bold text-xl tracking-tight text-white">FlashForge</span>
          </div>
          <p className="text-muted text-sm">Your personal study studio</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={16} />
          New Deck
        </button>
      </div>

      {/* Stats strip */}
      {decks.length > 0 && (
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { label: 'Decks', value: decks.length, icon: Layers },
            { label: 'Total Cards', value: decks.reduce((a, d) => a + d.cards.length, 0), icon: BookOpen },
            { label: 'Avg per Deck', value: decks.length ? Math.round(decks.reduce((a, d) => a + d.cards.length, 0) / decks.length) : 0, icon: ChevronRight },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="card p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                <Icon size={18} className="text-accent" />
              </div>
              <div>
                <p className="text-2xl font-syne font-bold text-white">{value}</p>
                <p className="text-xs text-muted">{label}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Deck grid */}
      {decks.length === 0 ? (
        <EmptyState onCreate={() => setShowModal(true)} />
      ) : (
        <>
          <h2 className="font-syne font-semibold text-lg text-white mb-4">Your Decks</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {decks.map((deck, i) => (
              <DeckCard
                key={deck.id}
                deck={deck}
                index={i}
                onStudy={() => onStudy(deck.id)}
                onEdit={() => onEdit(deck.id)}
                onDelete={() => onDeleteDeck(deck.id)}
              />
            ))}
          </div>
        </>
      )}

      {showModal && (
        <DeckModal
          DECK_COLORS={DECK_COLORS}
          onSave={handleCreate}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}

function DeckCard({ deck, index, onStudy, onEdit, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false)

  return (
    <div
      className="card p-5 flex flex-col gap-3 hover:border-white/20 transition-all duration-300 group animate-slideUp"
      style={{ animationDelay: `${index * 60}ms`, opacity: 0 }}
    >
      {/* Color bar */}
      <div className="h-1.5 rounded-full w-16" style={{ background: deck.color }} />

      <div className="flex-1">
        <h3 className="font-syne font-bold text-white text-lg leading-tight mb-1 truncate">{deck.title}</h3>
        {deck.description && (
          <p className="text-muted text-sm line-clamp-2">{deck.description}</p>
        )}
      </div>

      <div className="flex items-center justify-between">
        <span className="badge bg-surface2 text-muted">
          <BookOpen size={11} />
          {deck.cards.length} card{deck.cards.length !== 1 ? 's' : ''}
        </span>

        <div className="flex items-center gap-1">
          {confirmDelete ? (
            <div className="flex items-center gap-1 animate-fadeIn">
              <button className="text-xs text-red-400 hover:text-red-300 px-2 py-1" onClick={onDelete}>Confirm</button>
              <button className="text-xs text-muted hover:text-white px-2 py-1" onClick={() => setConfirmDelete(false)}>Cancel</button>
            </div>
          ) : (
            <>
              <button className="btn-ghost p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" onClick={onEdit} title="Edit">
                <Pencil size={14} />
              </button>
              <button className="btn-danger p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => setConfirmDelete(true)} title="Delete">
                <Trash2 size={14} />
              </button>
            </>
          )}
        </div>
      </div>

      <div className="flex gap-2 pt-1 border-t border-border">
        <button
          className="flex-1 btn-outline py-2 text-sm justify-center rounded-xl"
          onClick={onEdit}
        >
          <Pencil size={13} />
          Edit
        </button>
        <button
          className="flex-1 btn-primary py-2 text-sm justify-center rounded-xl"
          onClick={onStudy}
          disabled={deck.cards.length === 0}
          style={{ opacity: deck.cards.length === 0 ? 0.4 : 1, cursor: deck.cards.length === 0 ? 'not-allowed' : 'pointer' }}
        >
          <BookOpen size={13} />
          Study
        </button>
      </div>
    </div>
  )
}

function EmptyState({ onCreate }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-5">
      <div className="w-20 h-20 rounded-3xl bg-accent/10 flex items-center justify-center">
        <Zap size={36} className="text-accent" />
      </div>
      <div className="text-center">
        <h2 className="font-syne font-bold text-2xl text-white mb-2">No decks yet</h2>
        <p className="text-muted">Create your first flashcard deck to start studying</p>
      </div>
      <button className="btn-primary px-6 py-3 text-base" onClick={onCreate}>
        <Plus size={18} />
        Create your first deck
      </button>
    </div>
  )
}
