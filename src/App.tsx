import { Header } from "./components/Header";
import { Feed } from "./components/Feed";
import { Layout } from "./components/Layout";
import { posts } from "./data/seed";
import "./App.css";

function App() {
  return (
    <Layout
      header={<Header />}
      sidebar={<h2>Qui suivre</h2>}
    >
      <Feed posts={posts} />
    </Layout>
  );
}

export default App;