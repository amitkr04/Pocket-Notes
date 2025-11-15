import React from "react";
import "../Styles/Body.css";
const Body = ({ notes }) => {
  return (
    <div className="notes-container">
      <div className="notes-wrapper">
        {notes.length > 0 ? (
          notes.map((note) => (
            <div key={note.id} className="note-card">
              <p className="note-content">{note.content}</p>
              <div className="note-footer">
                <span className="note-timestamp">
                  {note.date} • {note.time}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p className="empty-message">No notes yet. Start typing below!</p>
        )}
      </div>
    </div>
  );
};

export default Body;
