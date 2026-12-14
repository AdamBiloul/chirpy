import { Header } from "./components/Header";
import { Feed } from "./components/Feed";
import { posts } from "./data/seed";

function App() {
  return (
    <>
      <Header />

      <main>
        <Feed posts={posts} />
      </main>
    </>
  );
}

export default App;