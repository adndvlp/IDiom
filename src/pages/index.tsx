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
        <details className="idiom-catalog">
          <summary>{text.capabilities.title}</summary>
          <p>{text.capabilities.deviceSpeech}</p>
          <p>{navigation.capabilities.freeTranslation.directions.length
            ? text.capabilities.translationAvailable : text.capabilities.translationPending}</p>
          {navigation.languages.map(({id, label}) => {
            const capability = navigation.capabilities.languages[id];
            const features = [
              [text.capabilities.audio, capability.reviewedAudio > 0],
              [text.capabilities.context, capability.contextual],
              [text.capabilities.exercises, capability.practice],
              [text.standards.title, capability.standards],
            ] as const;
            return <div key={id}>
              <h2>{label}</h2>
              {capability.fallbacks > 0 && <p>{text.capabilities.fallbacks} · {capability.fallbacks}</p>}
              <ul>{features.map(([name, available]) =>
                <li key={name}>{name} · {available ? text.capabilities.available : text.capabilities.unavailable}</li>)}</ul>
            </div>;
          })}
        </details>
      </main>
    </Layout>
  );
}
