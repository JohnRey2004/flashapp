import { useState, useCallback } from 'react'

const generateId = () => Math.random().toString(36).slice(2, 10)

const SAMPLE_DECKS = [
  {
    id: generateId(),
    title: 'JavaScript Basics',
    description: 'Core JS concepts every dev should know',
    color: '#f97316',
    createdAt: new Date().toISOString(),
    cards: [
      { id: generateId(), question: 'What is a closure in JavaScript?', answer: 'A closure is a function that retains access to its outer lexical scope even after the outer function has returned.' },
      { id: generateId(), question: 'What does `typeof null` return?', answer: '"object" — this is a well-known JavaScript bug that has been kept for backward compatibility.' },
      { id: generateId(), question: 'What is the difference between `==` and `===`?', answer: '`==` checks value equality with type coercion, while `===` checks both value and type without coercion (strict equality).' },
      { id: generateId(), question: 'What is event bubbling?', answer: 'Event bubbling is when an event on a child element propagates up through its parent elements in the DOM tree.' },
    ],
  },
  {
    id: generateId(),
    title: 'World Capitals',
    description: 'Test your geography knowledge',
    color: '#8b5cf6',
    createdAt: new Date().toISOString(),
    cards: [
      { id: generateId(), question: 'What is the capital of Japan?', answer: 'Tokyo' },
      { id: generateId(), question: 'What is the capital of Australia?', answer: 'Canberra (not Sydney!)' },
      { id: generateId(), question: 'What is the capital of Brazil?', answer: 'Brasília' },
    ],
  },
]

const DECK_COLORS = [
  '#f97316', '#8b5cf6', '#06b6d4', '#10b981',
  '#f43f5e', '#eab308', '#3b82f6', '#ec4899',
]

export function useFlashcards() {
  const [decks, setDecks] = useState(SAMPLE_DECKS)
  const [activeDeckId, setActiveDeckId] = useState(null)
  const [view, setView] = useState('home') // home | study | edit

  const activeDeck = decks.find(d => d.id === activeDeckId) || null

  // ---------- Deck CRUD ----------
  const createDeck = useCallback((title, description = '', color = DECK_COLORS[0]) => {
    const deck = { id: generateId(), title, description, color, createdAt: new Date().toISOString(), cards: [] }
    setDecks(prev => [deck, ...prev])
    return deck.id
  }, [])

  const updateDeck = useCallback((id, patch) => {
    setDecks(prev => prev.map(d => d.id === id ? { ...d, ...patch } : d))
  }, [])

  const deleteDeck = useCallback((id) => {
    setDecks(prev => prev.filter(d => d.id !== id))
    if (activeDeckId === id) {
      setActiveDeckId(null)
      setView('home')
    }
  }, [activeDeckId])

  // ---------- Card CRUD ----------
  const addCard = useCallback((deckId, question = '', answer = '') => {
    const card = { id: generateId(), question, answer }
    setDecks(prev => prev.map(d =>
      d.id === deckId ? { ...d, cards: [...d.cards, card] } : d
    ))
    return card.id
  }, [])

  const updateCard = useCallback((deckId, cardId, patch) => {
    setDecks(prev => prev.map(d =>
      d.id === deckId
        ? { ...d, cards: d.cards.map(c => c.id === cardId ? { ...c, ...patch } : c) }
        : d
    ))
  }, [])

  const deleteCard = useCallback((deckId, cardId) => {
    setDecks(prev => prev.map(d =>
      d.id === deckId
        ? { ...d, cards: d.cards.filter(c => c.id !== cardId) }
        : d
    ))
  }, [])

  const reorderCards = useCallback((deckId, fromIndex, toIndex) => {
    setDecks(prev => prev.map(d => {
      if (d.id !== deckId) return d
      const cards = [...d.cards]
      const [moved] = cards.splice(fromIndex, 1)
      cards.splice(toIndex, 0, moved)
      return { ...d, cards }
    }))
  }, [])

  return {
    decks,
    activeDeck,
    activeDeckId,
    view,
    setView,
    setActiveDeckId,
    createDeck,
    updateDeck,
    deleteDeck,
    addCard,
    updateCard,
    deleteCard,
    reorderCards,
    DECK_COLORS,
  }
}
