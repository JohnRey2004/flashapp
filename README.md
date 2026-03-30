# ⚡ FlashForge — Flashcard Studio

A Quizizz-style flashcard app built with **React + Vite + Tailwind CSS**.

## Features

- 📚 **Multiple Decks** — Create, edit, and delete flashcard decks
- ✏️ **Card Editor** — Add, edit, and delete cards inline with a two-column layout
- 🎴 **Study Mode** — Animated 3D card flip, keyboard navigation, Know/Again rating
- 📊 **Session Summary** — Score breakdown, per-card results, retry missed cards
- 🔀 **Shuffle** — Randomize card order each session
- ⌨️ **Keyboard Shortcuts** — Space to flip, ←/→ to navigate, K/A to rate
- 🎨 **Color Themes** — Pick a color per deck

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## Keyboard Shortcuts (Study Mode)

| Key | Action |
|-----|--------|
| `Space` | Flip card |
| `←` / `→` | Previous / Next card |
| `K` | Mark as "Got It" (after flip) |
| `A` | Mark as "Study Again" (after flip) |

## Project Structure

```
src/
├── hooks/
│   └── useFlashcards.js   # Core state management (decks + cards CRUD)
├── components/
│   ├── HomeView.jsx        # Deck grid, stats, create/delete
│   ├── EditView.jsx        # Deck editor with card CRUD
│   ├── StudyView.jsx       # Flip card study mode + summary
│   └── DeckModal.jsx       # Create/edit deck metadata modal
├── App.jsx                 # Root: view routing
├── main.jsx                # React entry point
└── index.css               # Tailwind + custom styles
```

## Build for Production

```bash
npm run build
# Output in /dist
```
