import Translate, {translate} from '@docusaurus/Translate';
import Layout from '@theme/Layout';

export default function Home() {
  const title = translate({
    id: 'home.title',
    message: 'Consulta de idiomas',
  });

  return (
    <Layout title={title}>
      <main className="container idiom-home">
        <h1>{title}</h1>
        <section className="idiom-catalog" aria-labelledby="catalog-heading">
          <h2 id="catalog-heading">
            <Translate id="home.catalog">Catálogo</Translate>
          </h2>
          <p>
            <Translate id="home.catalog.empty">Todavía no hay fichas publicadas.</Translate>
          </p>
        </section>
      </main>
    </Layout>
  );
}
