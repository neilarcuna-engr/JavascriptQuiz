const questions = ['q1','q2','q3','q4','q5'];

const correctAnswers = {
  q1: 'Both',
  q2: 'number',
  q3: 'JSON.parse',
  q4: 'Strict equality',
  q5: 'Character'
};

const explanations = {
  q1: 'Both `var` and `let` can be used to declare variables in JavaScript.',
  q2: '`NaN` is of type `number` in JavaScript.',
  q3: '`JSON.parse()` converts a JSON string to a JavaScript object.',
  q4: '`===` checks for strict equality (value and type).',
  q5: 'JavaScript does not have a `Character` data type.'
};

let currentQuestion = 0;
let score = 0;
let answers = {};

// Show first question on load
document.addEventListener('DOMContentLoaded', () => {
  showQuestion(currentQuestion);
});

// Event Listeners
document.getElementById('nextBtn').addEventListener('click', nextQuestion);
document.getElementById('restartBtn').addEventListener('click', restartQuiz);

function showQuestion(index) {
  questions.forEach((q, i) => {
    const el = document.getElementById(q);
    if (i === index) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
}

function nextQuestion() {
  const current = questions[currentQuestion];
  const selected = document.querySelector(`input[name=${current}]:checked`);
  
  if (!selected) {
    alert('Please select an answer.');
    return;
  }

  answers[current] = selected.value;

  const feedback = document.getElementById(`feedback${currentQuestion+1}`);
  if (selected.value === correctAnswers[current]) {
    feedback.innerHTML = `<span class="correct">Correct! ${explanations[current]}</span>`;
    score++;
  } else {
    feedback.innerHTML = `<span class="incorrect">Incorrect. ${explanations[current]}</span>`;
  }

  currentQuestion++;
  document.getElementById('progressBar').style.width = `${(currentQuestion/questions.length)*100}%`;

  if (currentQuestion < questions.length) {
    showQuestion(currentQuestion);
  } else {
    document.getElementById('quizContainer').style.display = 'none';
    document.getElementById('results').style.display = 'block';
    document.getElementById('score').textContent = `You scored ${score} out of ${questions.length}.`;
    let details = '';
    questions.forEach((q, i) => {
      details += `Q${i+1}: ${answers[q] === correctAnswers[q] ? 'Correct' : 'Incorrect'}<br>`;
    });
    document.getElementById('details').innerHTML = details;
  }
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  answers = {};
  const radios = document.querySelectorAll('input[type="radio"]');
  radios.forEach(r => r.checked = false);
  document.querySelectorAll('.feedback').forEach(f => f.innerHTML = '');
  document.getElementById('progressBar').style.width = '0%';
  document.getElementById('quizContainer').style.display = 'block';
  document.getElementById('results').style.display = 'none';
  showQuestion(currentQuestion);
}
