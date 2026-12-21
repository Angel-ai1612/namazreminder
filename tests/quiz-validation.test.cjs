// Run from the repository root: node --test tests/quiz-validation.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

function fixture(name, subject) {
  const nodes = Object.fromEntries(['quizForm', 'name', 'age', 'subject', 'message', 'greeting', 'favSubject'].map(id => {
    const classes = new Set(id === 'message' ? ['hidden'] : []);
    return [id, { value: '', innerText: '', classes,
      classList: { add: value => classes.add(value), remove: value => classes.delete(value) },
      addEventListener(event, callback) { this.submit = callback; },
      validityReports: 0,
      reportValidity() { this.validityReports++; return false; },
    }];
  }));
  nodes.name.value = name;
  nodes.subject.value = subject;
  nodes.age.value = '12';
  vm.runInNewContext(readFileSync(join(__dirname, '..', 'script.js'), 'utf8'), {
    document: { getElementById: id => nodes[id] },
  });
  return nodes;
}

function submit(nodes) {
  let prevented = false;
  nodes.quizForm.submit({ preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
}

for (const [name, subject] of [['   ', 'Math'], ['Sam', ' \t ']]) {
  test('whitespace-only required field keeps the form visible: ' + JSON.stringify([name, subject]), () => {
    const nodes = fixture(name, subject);
    submit(nodes);
    assert.equal(nodes.quizForm.classes.has('hidden'), false);
    assert.equal(nodes.message.classes.has('hidden'), true);
    assert.equal(nodes.quizForm.validityReports, 1);
    assert.equal(nodes.greeting.innerText, '');
  });
}

test('valid inputs are trimmed before the greeting is displayed', () => {
  const nodes = fixture('  Sam  ', '  Math  ');
  submit(nodes);
  assert.equal(nodes.greeting.innerText, 'Yo Sam, at 12 years young! 🚀');
  assert.equal(nodes.favSubject.innerText, 'Math');
  assert.equal(nodes.quizForm.classes.has('hidden'), true);
  assert.equal(nodes.message.classes.has('hidden'), false);
  assert.equal(nodes.quizForm.validityReports, 0);
});

test('correcting a rejected field allows the next submission', () => {
  const nodes = fixture('   ', 'Math');
  submit(nodes);
  nodes.name.value = 'Sam';
  submit(nodes);
  assert.equal(nodes.message.classes.has('hidden'), false);
  assert.equal(nodes.greeting.innerText, 'Yo Sam, at 12 years young! 🚀');
});
