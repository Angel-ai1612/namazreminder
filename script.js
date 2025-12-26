document.getElementById('quizForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent page reload
    
    // Get user inputs
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const subject = document.getElementById('subject').value;
    // We could use hobby too, but keeping it simple
    
    // Hide form, show message
    document.getElementById('quizForm').classList.add('hidden');
    document.getElementById('message').classList.remove('hidden');
    
    // Personalize message
    document.getElementById('greeting').innerText = `Yo ${name}, at ${age} years young! 🚀`;
    document.getElementById('favSubject').innerText = subject;
});