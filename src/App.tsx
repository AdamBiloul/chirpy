import { Button } from "./exercices/A3";

function App() {
  return (
    
    <main>
      <h1>Chirpy</h1>

      <Button
        label="Valider"
        variant="primary"
        onClick={() => alert("Validation réussie")}
      />

      <Button
        label="Supprimer"
        variant="danger"
        onClick={() => alert("Suppression")}
      />

      <Button label="Annuler" variant="primary" />
    </main>
  );
}

export default App;