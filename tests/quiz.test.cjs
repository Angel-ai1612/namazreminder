// Run from the repository root: node --test tests/quiz.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

function loadQuiz(values = {}) {
  const nodes = Object.fromEntries(['quizForm', 'name', 'age', 'subject', 'message', 'greeting', 'favSubject'].map(id => {
    const classes = new Set(id === 'message' ? ['hidden'] : []);
    const node = {
      value: values[id] || '', innerText: '', classes,
      classList: { add: value => classes.add(value), remove: value => classes.delete(value) },
      addEventListener(event, listener) { assert.equal(event, 'submit'); this.submit = listener; },
    };
    Object.defineProperty(node, 'innerHTML', { set() { throw new Error('User text must not be rendered as HTML'); } });
    return [id, node];
  }));
  const source = readFileSync(join(__dirname, '..', 'script.js'), 'utf8');
  vm.runInNewContext(source, { document: { getElementById: id => nodes[id] } });
  return nodes;
}

function submit(nodes) {
  let prevented = false;
  nodes.quizForm.submit({ preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
}

test('submission prevents navigation and switches from form to message', () => {
  const nodes = loadQuiz({ name: 'Sam', age: '12', subject: 'Math' });
  submit(nodes);
  assert.equal(nodes.quizForm.classes.has('hidden'), true);
  assert.equal(nodes.message.classes.has('hidden'), false);
  assert.equal(nodes.greeting.innerText, 'Yo Sam, at 12 years young! 🚀');
  assert.equal(nodes.favSubject.innerText, 'Math');
});

test('user-provided markup remains literal text', () => {
  const name = '<img src=x onerror=alert(1)>';
  const subject = '<b>Science & art</b>';
  const nodes = loadQuiz({ name, age: '16', subject });
  submit(nodes);
  assert.equal(nodes.greeting.innerText, 'Yo ' + name + ', at 16 years young! 🚀');
  assert.equal(nodes.favSubject.innerText, subject);
});

test('a subsequent submission reads current values', () => {
  const nodes = loadQuiz({ name: 'Sam', age: '12', subject: 'Math' });
  submit(nodes);
  nodes.name.value = 'Alex';
  nodes.subject.value = 'Music';
  submit(nodes);
  assert.equal(nodes.greeting.innerText, 'Yo Alex, at 12 years young! 🚀');
  assert.equal(nodes.favSubject.innerText, 'Music');
});
