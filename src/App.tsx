import { CharCount } from "./exercices/A4";

function App() {
  return (
    <main>
      <h1>Chirpy</h1>

      <p><CharCount text="" /></p>
      <p><CharCount text="A" /></p>
      <p><CharCount text="Adam" /></p>
      <p><CharCount text="Bonjour Adam" /></p>
    </main>
  );
}

export default App;