import { useState } from "react";
import "./App.css";
import LeftSection from "./components/LeftSection";
import RightSection from "./components/RightSection";
import NotesPage from "./pages/NotesPage";

function App() {
  const [selectedGroup, setSelectedGroup] = useState(null);

  return (
    <>
      <div className={`app-container ${selectedGroup ? "group-selected" : ""}`}>
        <LeftSection
          setSelectedGroup={setSelectedGroup}
          selectedGroup={selectedGroup}
        />
        {selectedGroup ? (
          <NotesPage
            selectedGroup={selectedGroup}
            setSelectedGroup={setSelectedGroup}
          />
        ) : (
          <RightSection />
        )}
      </div>
    </>
  );
}

export default App;
