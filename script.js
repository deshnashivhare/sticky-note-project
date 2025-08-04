const addNoteBtn = document.getElementById('addNoteBtn');
const notesContainer = document.getElementById('notesContainer');

// Load notes from localStorage
function loadNotes() {
  const notes = JSON.parse(localStorage.getItem('stickyNotes')) || [];
  notesContainer.innerHTML = '';
  notes.forEach((note, index) => {
    createNote(note);
  });
}

// Save notes to localStorage
function saveNotes() {
  const notes = Array.from(document.querySelectorAll('.note textarea')).map(note => note.value);
  localStorage.setItem('stickyNotes', JSON.stringify(notes));
}

// Create a new note
function createNote(text = '') {
  const note = document.createElement('div');
  note.className = 'note';

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.oninput = saveNotes;

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'deleteBtn';
  deleteBtn.textContent = '×';
  deleteBtn.onclick = () => {
    note.remove();
    saveNotes();
  };

  note.appendChild(deleteBtn);
  note.appendChild(textarea);
  notesContainer.appendChild(note);
}

// Add note button handler
addNoteBtn.addEventListener('click', () => {
  createNote();
  saveNotes();
});

// Load notes on startup
loadNotes();
