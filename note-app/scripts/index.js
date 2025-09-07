  function clearNote() {
    document.getElementById('note-input').value = '';
  }

  function saveNote() {
    const noteContent = document.getElementById('note-input').value;
    localStorage.setItem('savedNote', noteContent);
    alert('Note saved!');
    clearNote();
  }

    window.onload = function() {
    const savedNote = localStorage.getItem('savedNote');
    if (savedNote) {
      document.getElementById('note-input').value = savedNote;
    }
}