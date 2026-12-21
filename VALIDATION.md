# Quiz input validation

The name and favorite-subject fields are trimmed before the greeting is built. If either becomes empty, the form stays visible and requests the browser's native required-field feedback. Surrounding whitespace is removed from valid values.

Run the regression tests from the repository root with Node.js:

```bash
node --test tests/quiz-validation.test.cjs
```

The tests cover whitespace-only names and subjects, valid trimmed inputs and retrying after a rejected field. They use a DOM fixture; browser-native validation messages and visual styling still require a browser check.
