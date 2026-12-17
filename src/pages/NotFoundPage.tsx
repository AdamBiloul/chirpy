import { Link } from "react-router";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";

export function NotFoundPage() {
  return (
    <Layout header={<Header />}>
      <section className="feed-empty">
        <p>404</p>
        <h2>Page introuvable</h2>
        <Link to="/feed">Retour au fil</Link>
      </section>
    </Layout>
  );
}
