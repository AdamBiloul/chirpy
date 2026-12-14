import { CharCount } from "./exercices/A4";
import { Panel } from "./exercices/A5";

function App() {
  return (
    <main>
      <h1>Chirpy</h1>

      <Panel title="À propos">
        <p>Dev front-end.</p>
      </Panel>

      <Panel title="Statistiques">
        <CharCount text="Bonjour" />
      </Panel>
    </main>
  );
}

export default App;