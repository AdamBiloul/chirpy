import { Header } from "./components/Header";
import { Feed } from "./components/Feed";
import { Layout } from "./components/Layout";
import { Suggestions } from "./components/Suggestions";
import { posts, users } from "./data/seed";
import "./App.css";

function App() {
  return (
    <Layout
      header={<Header />}
      sidebar={<Suggestions users={users} />}
    >
      <Feed posts={posts} />
    </Layout>
  );
}

export default App;