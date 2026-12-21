import Icon from '../Icon';
import {useNavigation, useNavigationText} from '../navigation/navigation';

export default function Availability({showEmpty}: {showEmpty: boolean}) {
  const {languages, capabilities} = useNavigation();
  const {capabilities: text, standards, catalogEmpty} = useNavigationText();
  return <details className="idiom-availability">
    <summary>
      {showEmpty && <span className="idiom-catalog-empty">{catalogEmpty}</span>}
      <span className="idiom-availability-toggle">
        <Icon name="info" size={18}/>{text.title}<Icon name="down" size={17}/>
      </span>
    </summary>
    <div className="idiom-availability-content">
      <p>{text.aiReview}</p>
      <p>{text.deviceSpeech}</p>
      <p>{capabilities.freeTranslation.directions.length ? text.translationAvailable : text.translationPending}</p>
      {languages.map(({id, label}) => {
        const capability = capabilities.languages[id];
        const features = [
          [text.audio, capability.reviewedAudio > 0],
          [text.context, capability.contextual],
          [text.exercises, capability.practice],
          [standards.title, capability.standards],
        ] as const;
        return <section key={id}>
          <h3>{label}</h3>
          {capability.fallbacks > 0 && <p>{text.fallbacks} · {capability.fallbacks}</p>}
          <dl>{features.map(([name, available]) => <div key={name}><dt>{name}</dt>
            <dd><Icon name={available ? 'check' : 'clock'} size={15}/>{available ? text.available : text.unavailable}</dd>
          </div>)}</dl>
        </section>;
      })}
    </div>
  </details>;
}
