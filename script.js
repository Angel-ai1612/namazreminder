document.getElementById('quizForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent page reload
    
    // Get user inputs
    const nameInput = document.getElementById('name');
    const subjectInput = document.getElementById('subject');
    nameInput.value = nameInput.value.trim();
    subjectInput.value = subjectInput.value.trim();
    const name = nameInput.value;
    const age = document.getElementById('age').value;
    const subject = subjectInput.value;
    if (!name || !subject) {
        document.getElementById('quizForm').reportValidity();
        return;
    }
    // We could use hobby too, but keeping it simple
    
    // Hide form, show message
    document.getElementById('quizForm').classList.add('hidden');
    document.getElementById('message').classList.remove('hidden');
    
    // Personalize message
    document.getElementById('greeting').innerText = `Yo ${name}, at ${age} years young! 🚀`;
    document.getElementById('favSubject').innerText = subject;
});