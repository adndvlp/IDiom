import {useEffect, useId, useRef, useState} from 'react';
import type {RefObject} from 'react';
import {evaluateExercise, orderAnswer, solutions} from '../../learning/exercises.mts';
import {grades} from '../../learning/types.mts';
import type {Assessment, Grade, PracticeExercise} from '../../learning/types.mts';
import {useNavigationText} from '../navigation/navigation';
import ListenExercise from './ListenExercise';
import PracticeLoad from './PracticeLoad';
import ReviewToggle from './ReviewToggle';
import {useStaticCollection} from '../navigation/useStaticCollection';
import {useReviews} from './useReviews';

function OrderInput({tokens, order, onChange, lang}: {
  tokens: string[]; order: number[]; onChange: (order: number[]) => void; lang: string;
}) {
  const text = useNavigationText().practice;
  return <>
    <div role="group" aria-label={text.tokens} className="idiom-practice-actions">
      {tokens.map((token, index) => <button type="button" key={index} disabled={order.includes(index)}
        className="idiom-button" onClick={() => onChange([...order, index])}><bdi lang={lang}>{token}</bdi></button>)}
    </div>
    <ol aria-label={text.order} className="idiom-practice-order">
      {order.map((index) => <li key={index}><bdi lang={lang}>{tokens[index]}</bdi></li>)}
    </ol>
    <button type="button" className="idiom-button" disabled={!order.length} onClick={() => onChange(order.slice(0, -1))}>{text.undo}</button>
  </>;
}

function Round({exercise, store, onNext, onRepeat, composing}: {
  exercise: PracticeExercise; store: ReturnType<typeof useReviews>; onNext: () => void; onRepeat: () => void;
  composing: RefObject<boolean>;
}) {
  const {practice: text} = useNavigationText();
  const id = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const [answer, setAnswer] = useState('');
  const [order, setOrder] = useState<number[]>([]);
  const [listening, setListening] = useState<'audio' | 'transcript'>();
  const [response, setResponse] = useState<Assessment>();
  const [save, setSave] = useState<'saving' | 'saved' | 'error'>();
  const requestId = useRef<string>(undefined);
  const recording = useRef(false);
  const answers = solutions(exercise);
  const flashcard = exercise.kind === 'flashcard';
  const tokenOrder = exercise.kind === 'order';
  const canAnswer = exercise.kind !== 'listening' || Boolean(listening);
  const needsInput = exercise.assessment === 'graded' && listening !== 'transcript';
  const input = tokenOrder ? orderAnswer(exercise, order) : answer;
  const complete = tokenOrder ? order.length === exercise.tokens?.length : Boolean(input.trim());

  useEffect(() => {
    heading.current?.focus();
    return () => {composing.current = false;};
  }, [composing]);

  async function grade(value: Grade) {
    if (!response || recording.current || save === 'saved' || !store.data.enabled) return;
    recording.current = true;
    setSave('saving');
    try {
      requestId.current ??= crypto.randomUUID();
      const {cardId, exerciseId, locale, revision} = exercise;
      const saved = await store.record({...response, id: requestId.current, cardId, exerciseId, locale, revision, grade: value, at: Date.now()});
      setSave(saved ? 'saved' : 'error');
    } catch {
      setSave('error');
    } finally {
      recording.current = false;
    }
  }

  return <section aria-labelledby={`${id}-prompt`} className="idiom-practice-round">
    <p className="idiom-muted">{text.kinds[exercise.kind]}</p>
    <h3 id={`${id}-prompt`} tabIndex={-1} ref={heading}>{exercise.prompt}</h3>
    {!response && <form className="idiom-practice-form" onSubmit={(event) => {
      event.preventDefault();
      if (!composing.current && canAnswer && (!needsInput || complete)) {
        setResponse(evaluateExercise(exercise, input, listening === 'transcript'));
      }
    }}>
      {exercise.audio && <ListenExercise audio={exercise.audio} onReady={(usedTranscript) => {
        setListening((previous) => previous === 'transcript' || usedTranscript ? 'transcript' : 'audio');
      }}/>}
      {!canAnswer && <p>{text.listenFirst}</p>}
      {canAnswer && !flashcard && (tokenOrder ?
        <OrderInput tokens={exercise.tokens!} order={order} onChange={setOrder} lang={exercise.answerLang}/>
        : exercise.kind === 'choice' ? <fieldset>
          <legend>{text.answer}</legend>
          {[...answers, ...exercise.distractors!].sort().map((value) => <label key={value}>
            <input type="radio" name={id} checked={answer === value} onChange={() => setAnswer(value)}/>
            <bdi lang={exercise.answerLang}>{value}</bdi>
          </label>)}
        </fieldset> : <label>{text.answer}<textarea rows={2} value={answer} lang={exercise.answerLang} dir="auto"
          onCompositionStart={() => {composing.current = true;}} onCompositionEnd={() => {composing.current = false;}}
          onChange={(event) => setAnswer(event.currentTarget.value)}/></label>)}
      <div className="idiom-practice-actions">
        <button type="submit" className="idiom-button" disabled={!canAnswer || (needsInput && !complete)}>
          {needsInput ? text.check : text.solution}
        </button>
        <button type="button" className="idiom-button" onClick={onNext}>{text.skip}</button>
      </div>
    </form>}
    {response && <>
      <div role="status" className="idiom-practice-feedback" data-correct={response.mode === 'graded' ? response.correct : undefined}>
        <p><strong>{response.mode === 'self' ? text.self : response.correct ? text.correct : text.incorrect}</strong></p>
        {input && <p>{text.answer} · <bdi lang={exercise.answerLang}>{input}</bdi></p>}
        <p>{text.solutions}</p>
        <ul>{Array.from(new Set(answers)).map((value) => <li key={value}><bdi lang={exercise.answerLang}>{value}</bdi></li>)}</ul>
        <p>{exercise.feedback}</p>
      </div>
      {store.data.enabled && save !== 'saved' && <fieldset className="idiom-practice-grades" disabled={save === 'saving'}>
        <legend>{text.grade}</legend>
        {grades.map((value) => <button key={value} type="button" className="idiom-button" onClick={() => void grade(value)}>{text.grades[value]}</button>)}
      </fieldset>}
      {save === 'saved' && <p role="status">{text.saved}</p>}
      {save === 'error' && <p role="alert">{text.saveError}</p>}
      <div className="idiom-practice-actions">
        <button type="button" className="idiom-button" disabled={save === 'saving'} onClick={onNext}>{text.next}</button>
        <button type="button" className="idiom-button" disabled={save === 'saving'} onClick={onRepeat}>{text.repeat}</button>
      </div>
    </>}
  </section>;
}

function ExerciseList({items, selected, onFinish, composing}: {
  items: PracticeExercise[]; selected?: string; onFinish: () => void; composing: RefObject<boolean>;
}) {
  const text = useNavigationText().practice;
  const store = useReviews();
  const [index, setIndex] = useState(() => Math.max(0, items.findIndex(({exerciseId}) => exerciseId === selected)));
  const [attempt, setAttempt] = useState(0);
  const exercise = items[index];
  return <>
    <ReviewToggle store={store}/>
    {exercise ? <>
      <div className="idiom-practice-step">
        <span>{text.step} {index + 1} {text.of} {items.length}</span>
        <progress value={index + 1} max={items.length} aria-label={text.step}/>
      </div>
      <Round key={`${exercise.exerciseId}/${exercise.revision}/${attempt}`} exercise={exercise} store={store} composing={composing}
        onNext={() => setIndex(index + 1)} onRepeat={() => setAttempt((value) => value + 1)}/>
    </> : <>
      <p role="status">{text.complete}</p>
      <div className="idiom-practice-actions">
        <button type="button" className="idiom-button" onClick={() => setIndex(0)}>{text.restart}</button>
        <button type="button" className="idiom-button" onClick={onFinish}>{text.close}</button>
      </div>
    </>}
  </>;
}

export default function PracticeSession({path, selected, onFinish, composing}: {
  path: string; selected?: string; onFinish: () => void; composing: RefObject<boolean>;
}) {
  const {state, retry} = useStaticCollection<PracticeExercise>(path);
  const text = useNavigationText().practice;
  if (!state || 'error' in state) return <PracticeLoad error={Boolean(state)} retry={retry}/>;
  return state.data.length ? <ExerciseList key={selected} items={state.data} selected={selected} onFinish={onFinish} composing={composing}/> :
    <p role="status">{text.empty}</p>;
}
