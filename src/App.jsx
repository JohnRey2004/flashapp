import { useFlashcards } from './hooks/useFlashcards'
import HomeView from './components/HomeView'
import EditView from './components/EditView'
import StudyView from './components/StudyView'

export default function App() {
  const {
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
  } = useFlashcards()

  const goHome = () => {
    setActiveDeckId(null)
    setView('home')
  }

  const goStudy = (id) => {
    setActiveDeckId(id)
    setView('study')
  }

  const goEdit = (id) => {
    setActiveDeckId(id)
    setView('edit')
  }

  return (
    <div className="min-h-screen">
      {view === 'home' && (
        <HomeView
          decks={decks}
          onStudy={goStudy}
          onEdit={goEdit}
          onCreateDeck={createDeck}
          onDeleteDeck={deleteDeck}
          DECK_COLORS={DECK_COLORS}
        />
      )}

      {view === 'edit' && activeDeck && (
        <EditView
          deck={activeDeck}
          onBack={goHome}
          onStudy={() => goStudy(activeDeckId)}
          onUpdateDeck={updateDeck}
          onAddCard={addCard}
          onUpdateCard={updateCard}
          onDeleteCard={deleteCard}
          onReorderCards={reorderCards}
          DECK_COLORS={DECK_COLORS}
        />
      )}

      {view === 'study' && activeDeck && (
        <StudyView
          deck={activeDeck}
          onBack={goHome}
        />
      )}
    </div>
  )
}
