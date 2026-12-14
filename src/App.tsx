import { EmailField } from "./exercices/A2";

function App() {
  return (
    <main>
      <h1>Chirpy</h1>

      <EmailField
        onTrack={() => alert("Champ email sélectionné")}
      />
    </main>
  );
}

export default App;