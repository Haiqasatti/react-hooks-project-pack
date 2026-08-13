import { useState } from 'react'
import './App4.css'

// A small set of pastel colors — each new note gets
// one at random, giving the grid a colorful sticky-note look.
const NOTE_COLORS = ['#fff3b0', '#ffd6e8', '#c9f2c7', '#c7e6ff', '#e6d6ff']

function getRandomColor() {
  return NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)]
}

function App4() {
  // Holds all notes. Each note: { id, title, content, color }
  const [notes, setNotes] = useState([])

  // Controlled inputs for the "add note" form
  const [titleInput, setTitleInput] = useState('')
  const [contentInput, setContentInput] = useState('')

  // ---------- ADD NOTE ----------
  const handleAddNote = (e) => {
    e.preventDefault()

    const trimmedTitle = titleInput.trim()
    const trimmedContent = contentInput.trim()

    // Require at least a title OR content — don't add a totally empty note
    if (trimmedTitle === '' && trimmedContent === '') return

    const newNote = {
      id: Date.now(),
      title: trimmedTitle,
      content: trimmedContent,
      color: getRandomColor(),
    }

    setNotes([newNote, ...notes]) // newest note appears first
    setTitleInput('')
    setContentInput('')
  }

  // ---------- DELETE ONE NOTE ----------
  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id))
  }

  // ---------- CLEAR ALL NOTES ----------
  const clearAllNotes = () => {
    setNotes([])
  }

  return (
    <div className="app4">
      <h2>App 4: Notes App</h2>
      <p className="app4-subtitle">Practicing useState and controlled inputs</p>

      {/* Add note form */}
      <form className="note-form" onSubmit={handleAddNote}>
        <input
          type="text"
          placeholder="Note title..."
          value={titleInput}
          onChange={(e) => setTitleInput(e.target.value)}
        />
        <textarea
          placeholder="Write your note here..."
          value={contentInput}
          onChange={(e) => setContentInput(e.target.value)}
          rows={3}
        />
        <button type="submit">+ Add Note</button>
      </form>

      {/* Toolbar: note count + clear all */}
      {notes.length > 0 && (
        <div className="notes-toolbar">
          <span>{notes.length} note{notes.length !== 1 ? 's' : ''}</span>
          <button className="clear-all-button" onClick={clearAllNotes}>
            Clear All
          </button>
        </div>
      )}

      {/* Notes grid / empty state */}
      {notes.length === 0 ? (
        <p className="empty-state">📝 No notes yet. Write your first one above!</p>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <div key={note.id} className="note-card" style={{ backgroundColor: note.color }}>
              <button
                className="delete-note-button"
                onClick={() => deleteNote(note.id)}
                aria-label="Delete note"
              >
                ✕
              </button>
              {note.title && <h3>{note.title}</h3>}
              {note.content && <p>{note.content}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App4