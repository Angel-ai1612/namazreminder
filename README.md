# namazreminder

A static Quick Quiz Adventure page. The form asks for a name, age, favorite subject and hobby, then displays a personalized greeting and study/prayer encouragement. The hobby field is collected but is not used in the message.

## Run locally

Open `index.html` directly in a browser, or serve this directory with Python:

```bash
python -m http.server 8000
```

Open http://localhost:8000. No package installation, build step or API credentials are needed. `index.html` loads `style.css` and `script.js` from this directory.

## Check the page

Submit the form with all required fields populated and an age of at least 1. The form should hide, and the message should contain your name, age and favorite subject. Reload the page to show the form again.

The current code provides a one-time encouragement message. It does not calculate prayer times, schedule reminders, send notifications or persist form answers.
