import { useState } from "react";
import "./App.css";
import CharacterViewer from "./components/characterViewer";
import { parseLssCharacter } from "./utils/parseLssCharacter";
import type { LssInnerCharacter } from "./types/lss";

function App() {
  const [character, setCharacter] = useState<LssInnerCharacter | null>(null);
  const [error, setError] = useState<string>("");

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = parseLssCharacter(text);
      setCharacter(parsed.character);
      setError("");
    } catch (err) {
      console.error(err);
      setCharacter(null);
      setError("Failed to parse this file.");
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <h1>D&D Sheet Viewer</h1>
        <input type="file" accept=".json,application/json" onChange={handleFileChange} />
      </header>

      {error && <p className="error-text">{error}</p>}

      {character ? (
        <CharacterViewer character={character} />
      ) : (
        <div className="empty-state">
          <p>Upload an LSS JSON file to preview the character sheet.</p>
        </div>
      )}
    </div>
  );
}

export default App;