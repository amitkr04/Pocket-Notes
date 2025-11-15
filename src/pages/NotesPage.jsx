import React, { useEffect, useRef, useState, useCallback } from "react";
import Header from "./Header";
import Body from "./Body";
import Footer from "./Footer";
import "../Styles/NotesPage.css";

const getStorageKey = (group) => (group ? `notes_${group.id}` : null);

const NotesPage = ({ selectedGroup, setSelectedGroup }) => {
  const [notes, setNotes] = useState([]);
  const hasJustLoaded = useRef(false);

  useEffect(() => {
    if (!selectedGroup) {
      setNotes([]);
      return;
    }

    const key = getStorageKey(selectedGroup);
    try {
      const saved = localStorage.getItem(key);
      if (saved) {
        const parsed = JSON.parse(saved);
        setNotes(Array.isArray(parsed) ? parsed : []);
      } else {
        setNotes([]);
      }
      hasJustLoaded.current = true;
    } catch (err) {
      console.error("Failed to load notes:", err);
      setNotes([]);
    }
  }, [selectedGroup]);

  useEffect(() => {
    if (!selectedGroup) return;
    const key = getStorageKey(selectedGroup);

    if (hasJustLoaded.current) {
      hasJustLoaded.current = false;
      return;
    }

    try {
      localStorage.setItem(key, JSON.stringify(notes));
    } catch (err) {
      console.error("Failed to save notes:", err);
    }
  }, [notes, selectedGroup]);

  const addNote = useCallback(
    (text) => {
      if (!selectedGroup || !text.trim()) return;

      const newNote = {
        id: crypto?.randomUUID?.() ?? Date.now().toString(),
        content: text.trim(),
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setNotes((prev) => {
        const updated = [...prev, newNote];

        try {
          const key = getStorageKey(selectedGroup);
          localStorage.setItem(key, JSON.stringify(updated));
        } catch (err) {
          console.error("Instant-save failed:", err);
        }

        return updated;
      });
    },
    [selectedGroup]
  );

  return (
    <div className="notes-page">
      <Header group={selectedGroup} setSelectedGroup={setSelectedGroup} />
      <Body notes={notes} />
      <Footer addNote={addNote} />
    </div>
  );
};

export default NotesPage;
