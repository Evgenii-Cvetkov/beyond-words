import { questions, instructions, materials, scoreTest } from './questions.js';

const get = id => document.getElementById(id);
const storageKey = 'beyond-words-level-test-v1';
const blocks = ['A1', 'A2', 'B1', 'B2'];
const outcomes = [
  { level: 'A0 / Pre-A1', product: 'beginner', title: 'Марафон Beginner', description: 'Вы в самом начале пути. Вам нужна последовательная база без необходимости подстраиваться под расписание преподавателя.' },
  { level: 'A1', product: 'elementary', title: 'Марафон Elementary', description: 'У вас уже есть база — проблема в том, что она пока не стала рабочей системой.' },
  { level: 'A2', product: 'a2', title: 'Группа A2', description: 'Базовый английский у вас уже есть. Следующий шаг — начать гораздо больше им пользоваться.' },
  { level: 'B1', product: 'b1', title: 'Группа B1', description: 'Вы уже можете общаться. Теперь задача — выйти из безопасного английского и научиться выражать более сложные мысли.' },
  { level: 'B2', product: 'b2', title: 'Группа B2', description: 'Вам уже не нужно «учить английский вообще». Вам нужна точность, диапазон и сложная разговорная практика.' }
];

function emptyState() {
  return { index: 0, answers: Array(questions.length).fill(null), started: false, finished: false, reviewing: false };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved || !Array.isArray(saved.answers) || saved.answers.length !== questions.length) return emptyState();
    const answers = saved.answers.map(answer => Number.isInteger(answer) && answer >= 0 && answer < 4 ? answer : null);
    return {
      index: Number.isInteger(saved.index) && saved.index >= 0 && saved.index < questions.length ? saved.index : 0,
      answers,
      started: Boolean(saved.started),
      reviewing: Boolean(saved.reviewing),
      finished: Boolean(saved.finished) && answers.every(answer => answer !== null)
    };
  } catch {
    return emptyState();
  }
}

let state = loadState();
let activeMaterial = null;
let canSave = true;

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    canSave = false;
    get('exit').textContent = 'К началу теста';
  }
}

function show(panel) {
  for (const id of ['intro', 'quiz', 'result']) get(id).hidden = id !== panel;
  if (panel !== 'quiz') get('material-body').querySelector('audio')?.pause();
}

function showIntro() {
  show('intro');
  get('start').textContent = state.started ? 'Продолжить тест' : 'Начать тест';
  get('intro-reset').hidden = !state.started;
  get('resume-note').hidden = !state.started;
  get('resume-note').textContent = canSave ? 'Ваши ответы сохранены в этом браузере.' : 'Браузер не разрешил сохранить ответы. Продолжить можно, пока эта страница открыта.';
}

function renderMaterial(question) {
  const key = question.material ?? (question.context ? `context-${question.id}` : null);
  if (key === activeMaterial) return;
  activeMaterial = key;
  const box = get('material');
  const body = get('material-body');
  body.querySelector('audio')?.pause();
  body.replaceChildren();
  box.hidden = !key;
  get('question-layout').classList.toggle('with-material', Boolean(key));
  if (!key) return;
  const material = materials[key];
  if (material?.kind === 'audio') {
    get('material-title').textContent = 'Аудирование';
    const player = document.createElement('audio');
    player.controls = true;
    player.preload = 'metadata';
    player.src = material.src;
    player.setAttribute('aria-label', 'Запись для заданий на аудирование');
    const note = document.createElement('p');
    note.className = 'hint';
    note.textContent = 'Прослушайте запись и ответьте на два вопроса.';
    player.addEventListener('error', () => {
      note.textContent = 'Запись не загрузилась. Обновите страницу, чтобы повторить попытку. Ответы сохранятся.';
    });
    body.append(player, note);
    return;
  }
  get('material-title').textContent = 'Материал к заданию';
  const passage = document.createElement('p');
  passage.lang = 'en';
  passage.textContent = material?.text ?? question.context;
  body.append(passage);
}

function updateProgress() {
  const count = state.answers.filter(answer => answer !== null).length;
  get('answered').textContent = `Отвечено ${count} из ${questions.length}`;
  get('progress').value = count;
}

function renderQuestion(message = '') {
  show('quiz');
  const question = questions[state.index];
  get('position').textContent = `Блок ${Math.floor(state.index / 8) + 1} из 4`;
  get('question-number').textContent = `Задание ${question.id} из ${questions.length}`;
  get('question-title').textContent = question.text;
  get('feedback').textContent = message;
  get('back').disabled = state.index === 0;
  get('next').textContent = state.reviewing || state.index === questions.length - 1 ? 'Показать результат' : 'Дальше';
  renderMaterial(question);
  get('choices').replaceChildren(...question.options.map((option, index) => {
    const label = document.createElement('label');
    label.className = 'choice';
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'answer';
    radio.value = String(index);
    radio.checked = state.answers[state.index] === index;
    radio.addEventListener('change', () => {
      state.answers[state.index] = index;
      get('feedback').textContent = '';
      save();
      updateProgress();
    });
    const text = document.createElement('span');
    text.textContent = `${'ABCD'[index]}. ${option}`;
    label.append(radio, text);
    return label;
  }));
  updateProgress();
  get('question-title').focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function renderResult() {
  show('result');
  const { scores, levelIndex } = scoreTest(state.answers);
  const outcome = outcomes[levelIndex];
  get('level').textContent = outcome.level;
  get('result-description').textContent = outcome.description;
  get('scores').replaceChildren(...scores.map((score, i) => {
    const item = document.createElement('li');
    const label = document.createElement('strong');
    label.textContent = blocks[i];
    item.append(label, `${score} из 8`);
    return item;
  }));
  get('level-details').hidden = outcome.level !== 'A2';
  get('recommended').textContent = outcome.title;
  get('recommendation-note').textContent = outcome.product.length === 2
    ? 'После оплаты школа свяжется с вами и подберёт конкретную группу на коротком созвоне.'
    : 'Выберите самостоятельный тариф или вариант с обратной связью куратора.';
  const query = new URLSearchParams({ product: outcome.product, from: 'test' });
  get('pay').href = `checkout.html?${query}`;
  get('ask').href = `./?${new URLSearchParams({ question: outcome.product, from: 'test' })}#apply`;
  get('result-title').focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

get('intro-lead').textContent = instructions[0];
get('instructions').replaceChildren(...instructions.slice(1).map(text => {
  const item = document.createElement('li');
  item.textContent = text;
  return item;
}));
get('start').disabled = false;
get('start').addEventListener('click', () => {
  state.started = true;
  save();
  renderQuestion();
});
get('exit').addEventListener('click', () => {
  showIntro();
  get('start').focus();
  window.scrollTo(0, 0);
});
get('back').addEventListener('click', () => {
  if (state.index === 0) return;
  state.index--;
  save();
  renderQuestion();
});
get('next').addEventListener('click', () => {
  if (!state.reviewing && state.index < questions.length - 1) {
    state.index++;
    save();
    renderQuestion();
    return;
  }
  const skipped = state.answers.indexOf(null);
  if (skipped !== -1) {
    state.reviewing = true;
    state.index = skipped;
    save();
    renderQuestion('Ответьте на пропущенные задания, чтобы увидеть результат.');
    return;
  }
  state.reviewing = false;
  state.finished = true;
  save();
  renderResult();
});
const reset = get('reset-dialog');
for (const id of ['intro-reset', 'result-reset']) {
  get(id).addEventListener('click', () => {
    reset.returnValue = 'cancel';
    reset.showModal();
  });
}
reset.addEventListener('close', () => {
  if (reset.returnValue !== 'reset') return;
  state = emptyState();
  save();
  showIntro();
  get('start').focus();
  window.scrollTo(0, 0);
});
if (state.finished) renderResult();
else showIntro();
