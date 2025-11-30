function checkAnswer() {
    const correctAnswer = "4";

    // Get selected radio button
    const selectedOption = document.querySelector('input[name="quiz"]:checked');
    const feedback = document.getElementById('feedback');

    // If no answer selected
    if (!selectedOption) {
        feedback.textContent = "Please select an answer first.";
        feedback.style.color = "red";
        return;
    }

    const userAnswer = selectedOption.value;

    // Compare answers
    if (userAnswer === correctAnswer) {
        feedback.textContent = "Correct! Well done.";
        feedback.style.color = "green";
    } else {
        feedback.textContent = "That's incorrect. Try again!";
        feedback.style.color = "red";
    }
}

// Add event listener
document.getElementById("submit-answer").addEventListener("click", checkAnswer);
