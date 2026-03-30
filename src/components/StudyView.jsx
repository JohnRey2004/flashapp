import { useState, useEffect, useCallback } from 'react'
import {
  ArrowLeft, RotateCcw, ChevronLeft, ChevronRight,
  Check, X, Shuffle, BarChart2, Trophy, RefreshCw
} from 'lucide-react'

function shuffleArray(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function StudyView({ deck, onBack }) {
  const [cards, setCards] = useState(deck.cards)
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [results, setResults] = useState([]) // 'know' | 'again'
  const [phase, setPhase] = useState('study') // 'study' | 'summary'
  const [shuffled, setShuffled] = useState(false)
  const [animDir, setAnimDir] = useState(null) // 'next' | 'prev'

  const current = cards[index]
  const progress = (index / cards.length) * 100
  const known = results.filter(r => r === 'know').length
  const again = results.filter(r => r === 'again').length

  const goNext = useCallback(() => {
    if (index >= cards.length - 1) {
      setPhase('summary')
      return
    }
    setAnimDir('next')
    setFlipped(false)
    setTimeout(() => {
      setIndex(i => i + 1)
      setAnimDir(null)
    }, 200)
  }, [index, cards.length])

  const goPrev = useCallback(() => {
    if (index <= 0) return
    setAnimDir('prev')
    setFlipped(false)
    setTimeout(() => {
      setIndex(i => i - 1)
      setAnimDir(null)
    }, 200)
  }, [index])

  const handleKnow = () => {
    setResults(r => { const n = [...r]; n[index] = 'know'; return n })
    goNext()
  }

  const handleAgain = () => {
    setResults(r => { const n = [...r]; n[index] = 'again'; return n })
    goNext()
  }

  const handleShuffle = () => {
    setCards(shuffleArray(deck.cards))
    setIndex(0)
    setFlipped(false)
    setResults([])
    setShuffled(true)
  }

  const handleRestart = () => {
    setCards(shuffled ? shuffleArray(deck.cards) : deck.cards)
    setIndex(0)
    setFlipped(false)
    setResults([])
    setPhase('study')
  }

  const handleRestartWrong = () => {
    const wrong = cards.filter((_, i) => results[i] === 'again' || results[i] === undefined)
    if (wrong.length === 0) return
    setCards(wrong)
    setIndex(0)
    setFlipped(false)
    setResults([])
    setPhase('study')
  }

  // Keyboard navigation
  useEffect(() => {
    const handler = (e) => {
      if (phase !== 'study') return
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goNext()
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') goPrev()
      if (e.key === ' ') { e.preventDefault(); setFlipped(f => !f) }
      if (e.key === 'k' || e.key === 'K') { if (flipped) handleKnow() }
      if (e.key === 'a' || e.key === 'A') { if (flipped) handleAgain() }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [phase, goNext, goPrev, flipped])

  if (phase === 'summary') {
    return <SummaryScreen results={results} cards={cards} known={known} again={again} onRestart={handleRestart} onRestartWrong={handleRestartWrong} onBack={onBack} />
  }

  const resultForCard = results[index]

  return (
    <div className="relative z-10 max-w-2xl mx-auto px-6 py-10 flex flex-col gap-6 animate-fadeIn">
      {/* Nav bar */}
      <div className="flex items-center gap-4">
        <button className="btn-ghost p-2.5 rounded-xl" onClick={onBack}>
          <ArrowLeft size={18} />
        </button>
        <div className="flex-1">
          <p className="text-xs text-muted mb-1 font-medium">{deck.title}</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            className="btn-ghost p-2 rounded-lg"
            onClick={handleShuffle}
            title="Shuffle"
          >
            <Shuffle size={15} className={shuffled ? 'text-accent' : ''} />
          </button>
          <button className="btn-ghost p-2 rounded-lg" onClick={handleRestart} title="Restart">
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      {/* Counter */}
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-3">
          <span className="badge bg-green-500/15 text-green-400">
            <Check size={11} /> {known} know
          </span>
          <span className="badge bg-red-500/15 text-red-400">
            <X size={11} /> {again} again
          </span>
        </div>
        <span className="text-muted text-sm font-mono">{index + 1} / {cards.length}</span>
      </div>

      {/* Flip Card */}
      <div
        className={`flip-card w-full cursor-pointer select-none transition-opacity duration-200 ${animDir ? 'opacity-0' : 'opacity-100'}`}
        style={{ height: '320px' }}
        onClick={() => setFlipped(f => !f)}
      >
        <div className={`flip-inner ${flipped ? 'flipped' : ''}`}>
          {/* Front */}
          <div
            className="flip-face"
            style={{
              background: 'linear-gradient(135deg, #1a1a24, #23232f)',
              border: `1.5px solid ${resultForCard === 'know' ? '#22c55e' : resultForCard === 'again' ? '#ef4444' : '#2e2e3e'}`,
            }}
          >
            <span className="text-xs text-muted uppercase tracking-widest mb-6 font-semibold">Question</span>
            <p className="text-white font-syne font-semibold text-xl text-center leading-relaxed max-w-sm">
              {current.question || 'No question set'}
            </p>
            <span className="text-xs text-muted mt-8">Click to reveal answer · Space</span>
          </div>

          {/* Back */}
          <div
            className="flip-face flip-back"
            style={{
              background: `linear-gradient(135deg, #1e1a2e, #261a1a)`,
              border: `1.5px solid ${deck.color}40`,
            }}
          >
            <span className="text-xs uppercase tracking-widest mb-6 font-semibold" style={{ color: deck.color }}>Answer</span>
            <p className="text-white text-lg text-center leading-relaxed max-w-sm">
              {current.answer || 'No answer set'}
            </p>
          </div>
        </div>
      </div>

      {/* Controls */}
      {flipped ? (
        <div className="flex gap-3 animate-slideUp" style={{ opacity: 1 }}>
          <button
            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl border border-red-500/40 text-red-400 hover:bg-red-500/10 transition-all active:scale-95 font-medium"
            onClick={handleAgain}
          >
            <X size={18} />
            Study Again
            <kbd className="text-xs opacity-50 ml-1">A</kbd>
          </button>
          <button
            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl border border-green-500/40 text-green-400 hover:bg-green-500/10 transition-all active:scale-95 font-medium"
            onClick={handleKnow}
          >
            <Check size={18} />
            Got It
            <kbd className="text-xs opacity-50 ml-1">K</kbd>
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-4">
          <button
            className="btn-ghost p-3 rounded-xl disabled:opacity-30"
            onClick={goPrev}
            disabled={index === 0}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            className="flex-1 btn-outline justify-center py-3 rounded-2xl"
            onClick={() => setFlipped(true)}
          >
            Flip Card
            <kbd className="text-xs opacity-50 ml-2">Space</kbd>
          </button>
          <button
            className="btn-ghost p-3 rounded-xl disabled:opacity-30"
            onClick={goNext}
            disabled={index === cards.length - 1}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}

      {/* Keyboard hint */}
      <p className="text-center text-xs text-muted">
        ← → to navigate · Space to flip
      </p>
    </div>
  )
}

function SummaryScreen({ results, cards, known, again, onRestart, onRestartWrong, onBack }) {
  const total = cards.length
  const pct = Math.round((known / total) * 100)

  return (
    <div className="relative z-10 max-w-lg mx-auto px-6 py-16 flex flex-col items-center gap-8 animate-slideUp" style={{ opacity: 1 }}>
      <div className="text-center">
        <div className="w-20 h-20 rounded-3xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
          <Trophy size={36} className="text-accent" />
        </div>
        <h2 className="font-syne font-bold text-3xl text-white mb-2">Round Complete!</h2>
        <p className="text-muted">Here's how you did this session</p>
      </div>

      {/* Big score */}
      <div className="text-center">
        <p className="font-syne font-bold text-6xl text-white">{pct}%</p>
        <p className="text-muted text-sm mt-1">correct</p>
      </div>

      {/* Stats */}
      <div className="w-full grid grid-cols-2 gap-3">
        <div className="card p-4 text-center">
          <p className="text-3xl font-syne font-bold text-green-400">{known}</p>
          <p className="text-xs text-muted mt-1">Cards Known</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-3xl font-syne font-bold text-red-400">{again}</p>
          <p className="text-xs text-muted mt-1">Need Review</p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full">
        <div className="progress-bar h-3 rounded-full">
          <div className="progress-fill h-full rounded-full" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {/* Card breakdown */}
      <div className="w-full flex flex-col gap-2 max-h-48 overflow-y-auto">
        {cards.map((card, i) => (
          <div key={card.id} className="flex items-center gap-3 text-sm">
            <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${results[i] === 'know' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
              {results[i] === 'know' ? <Check size={11} /> : <X size={11} />}
            </span>
            <span className="text-muted truncate flex-1">{card.question || 'Untitled'}</span>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="w-full flex flex-col gap-3">
        {again > 0 && (
          <button className="btn-primary w-full justify-center py-3 rounded-2xl" onClick={onRestartWrong}>
            <RefreshCw size={16} />
            Retry {again} Missed Card{again !== 1 ? 's' : ''}
          </button>
        )}
        <button className="btn-outline w-full justify-center py-3 rounded-2xl" onClick={onRestart}>
          <RotateCcw size={16} />
          Restart All
        </button>
        <button className="btn-ghost w-full justify-center py-3 rounded-2xl" onClick={onBack}>
          <ArrowLeft size={16} />
          Back to Decks
        </button>
      </div>
    </div>
  )
}
