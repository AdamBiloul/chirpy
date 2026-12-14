import { UserCard } from "./exercices/A7";

function App() {
  const user = {
    id: "1",
    username: "AdamBiloul",
    displayName: "Adam Biloul",
    avatarUrl: "https://github.com/AdamBiloul.png",
    bio: "Étudiant ingénieur en IA et Big Data - MBDS",
  };

  return (
    <main>
      <h1>Chirpy</h1>
      <UserCard user={user} />
    </main>
  );
}

export default App;