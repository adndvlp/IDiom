import {createHash} from 'node:crypto';
import {compileCourse} from '../../scripts/content/course.mts';

export const profile = {id: 'fixture-zh', tag: 'zh-Hans', voiceLocales: ['zh-CN'], script: 'Hans', direction: 'ltr',
  defaultReadingSystems: ['pinyin'], status: 'published', groupOrder: [], availableLocales: ['es', 'en']};

export const digest = (words) => createHash('sha256').update([...words].sort().join('\n')).digest('hex');

export function course() {
  return {version: 1, syllabus: {title: 'Temario', edition: '2025', sourceIds: ['fixture-source']},
    levels: [
      {id: 'one', label: {es: 'Nivel 1', en: 'Level 1'}, goal: {es: 'Empezar.', en: 'Start.'},
        target: {words: 9, characters: 9, writing: 2}, units: [
          {id: 'meet', label: {es: 'Conocerse', en: 'Meeting'}, lessons: ['greetings', 'names']}]},
      {id: 'two', label: {es: 'Nivel 2', en: 'Level 2'}, goal: {es: 'Seguir.', en: 'Go on.'},
        target: {words: 20, characters: 9, writing: 2}, units: []},
    ],
    speakers: {ana: {es: 'Ana', en: 'Anne'}, li: {es: 'Li', en: 'Li'}},
    retired: [{id: 'old-hello', groupId: 'hello-world', replacedBy: 'hello'}]};
}

const meta = (title, writing) => `---
title: {es: ${title}, en: ${title}}
goal: {es: Objetivo de ${title}., en: Goal of ${title}.}
writing: ${writing}
sourceIds: [fixture-source]
status: published
review: {reviewer: Prueba, date: '2026-12-23', evidence: tests/fixtures/p16.mjs}
---
`;

export const greetings = `${meta('Saludos', '你')}
## words greetings-words

- es: Palabras
- en: Words

| text | reading | es | en | pos | parts |
| --- | --- | --- | --- | --- | --- |
| 你好 | nǐ hǎo | hola | hello | interjection | 你=tú/you 好=bien/well |
| 你 | nǐ | tú | you | pronoun | |
| 好 | hǎo | bien; bueno | good; well | adjective | |
| 吗 | ma | ¿…? | …? | particle | |
| 女儿 | nǚ·ér | hija | daughter | noun | 女=mujer/woman 儿=niño/child |
| 安娜 | Ānnà | Ana | Anna | proper-noun | |

## rule hello

- es: Persona + 好
- en: Person + 好
- concepts: hello-world/greet-and-ask-wellbeing
- previous: hello-world
- revision: 2

### es

Di a quién saludas y añade 好.

### en

Say who you greet and add 好.

| text | es | en |
| --- | --- | --- |
| 女儿 好 ！ | ¡Hola, hija! | Hello, daughter! |
| ~ 你 女儿 [好/吗] 吗 ？ | ¿Está bien tu hija? | Is your daughter well? |

## dialogue greetings-dialogue

- es: En la puerta
- en: At the door

| who | text | es | en |
| --- | --- | --- | --- |
| ana | 你好 ！ | ¡Hola! | Hello! |
| li | 你好 ！ | ¡Hola! | Hello! |
| ana | 你=estás/are_you 好 吗 ？ | ¿Estás bien? | Are you well? |
| li | 安娜 好 。 | Ana está bien. | Anna is well. |
`;

export const names = `${meta('Nombres', '叫')}
## words names-words

- es: Palabras
- en: Words

| text | reading | es | en | pos | parts |
| --- | --- | --- | --- | --- | --- |
| 我 | wǒ | yo | I | pronoun | |
| 叫 | jiào | llamarse | to be called | verb | |
| 什么 | shénme | qué | what | pronoun | |
| 名字 | míngzi | nombre | name | noun | |
| +没 | méi | no | not | adverb | |

## rule ask-name

- es: 叫什么
- en: 叫什么

### es

Pregunta el nombre con 什么.

### en

Ask the name with 什么.

| text | es | en |
| --- | --- | --- |
| 你 叫=te_llamas/are_called 什么 名字 ？ | ¿Cómo te llamas? | What is your name? |

## dialogue names-dialogue

- es: Nombres
- en: Names

| who | text | es | en |
| --- | --- | --- | --- |
| ana | 我 叫=me_llamo 安娜 。 | Me llamo Ana. | My name is Anna. |
`;

export const lessons = (changes = {}) => new Map(Object.entries({greetings, names, ...changes}));

const family = `${meta('Familia', '妈')}
## words family-words

- es: Palabras
- en: Words

| text | reading | es | en | pos | parts |
| --- | --- | --- | --- | --- | --- |
| 妈妈 | māma | mamá | mom | noun | |

## rule whose

- es: 我妈妈
- en: 我妈妈

### es

Con la familia no hace falta 的.

### en

With family you do not need 的.

| text | es | en |
| --- | --- | --- |
| 我=mi/my 妈妈 叫=se_llama/is_called 安娜 。 | Mi mamá se llama Ana. | My mom is called Anna. |

## dialogue family-dialogue

- es: En casa
- en: At home

| who | text | es | en |
| --- | --- | --- | --- |
| li | 你好 ！ | ¡Hola! | Hello! |
| ana | 妈妈 好 ！ | ¡Hola, mamá! | Hi, Mom! |
`;

/** Curso sintético para las pruebas de interfaz, sin dependencias del currículo común. */
export function courseFixture() {
  const id = 'fixture-course';
  const target = {...profile, id, tag: 'zh-Hant', script: 'Hant', voiceLocales: ['zh-TW']};
  const {levels: [first, ...upcoming], ...base} = course();
  const second = {id: 'one-b', label: {es: 'Nivel 1B', en: 'Level 1B'}, goal: {es: 'Practicar.', en: 'Practice.'},
    target: {words: 1, characters: 1, writing: 1}, units: [{id: 'home', label: {es: 'La casa', en: 'Home'}, lessons: ['family']}]};
  const units = [{...first.units[0], lessons: ['greetings']},
    {id: 'naming', label: {es: 'Llamarse', en: 'Names'}, lessons: ['names']}];
  const source = {...base, levels: [{...first, units}, second, ...upcoming], retired: []};
  const local = (text) => text.replace(/^- (?:concepts|previous): .*\n/gm, '');
  const texts = new Map([...lessons({family})].map(([lesson, text]) => [lesson, local(text)]));
  const {course: compiled, groupOrder, ...records} = compileCourse(source, texts, target, id);
  return {profile: {...target, groupOrder}, course: compiled, concepts: [], examples: [], audio: [], exampleLocalizations: [], ...records,
    sources: [{id: 'fixture-source', title: 'Fuente de prueba', checkedAt: '2026-12-23', scope: 'Prueba', evidence: 'Prueba'}]};
}
