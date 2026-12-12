import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {useNavigation, useNavigationText} from '../components/navigation/navigation';

export default function Home() {
  const navigation = useNavigation();
  const text = useNavigationText();

  return (
    <Layout title={text.homeTitle}>
      <main className="container idiom-home">
        <h1>{text.homeTitle}</h1>
        <section className="idiom-catalog" aria-labelledby="catalog-heading">
          <h2 id="catalog-heading">{text.catalog}</h2>
          {navigation.languages.length ? <ul className="idiom-catalog-grid">
            {navigation.languages.map(({id, label, path}) => <li key={id}>
              <Link to={path} autoAddBaseUrl={false}>{label}<span aria-hidden="true">↗</span></Link>
            </li>)}
          </ul> : <p>{text.catalogEmpty}</p>}
        </section>
        {navigation.planned.length > 0 && <section className="idiom-catalog idiom-planned" aria-labelledby="planned-heading">
          <h2 id="planned-heading">{text.planned}</h2>
          <ul>{navigation.planned.map(({id, label}) => <li key={id}>{label}</li>)}</ul>
        </section>}
      </main>
    </Layout>
  );
}
