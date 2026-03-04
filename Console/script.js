// Define quiz questions and options
const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High-level Text Management Language", "Hyperlink and Text Markup Language", "Home Tool Markup Language"],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "Which of the following is NOT a JavaScript data type?",
    options: ["Number", "Boolean", "Character", "String"],
    answer: "Character"
  },
  {
    question: "What is CSS primarily used for?",
    options: ["Structuring content", "Styling web pages", "Adding interactivity", "Server-side scripting"],
    answer: "Styling web pages"
  },
  {
    question: "Which keyword is used to declare a constant in JavaScript?",
    options: ["var", "let", "const", "static"],
    answer: "const"
  },
  {
    question: "What is the purpose of the 'git clone' command?",
    options: ["To commit changes", "To create a new branch", "To copy a repository from a remote source", "To merge branches"],
    answer: "To copy a repository from a remote source"
  },
  {
    question: "Which of these is a front-end JavaScript framework?",
    options: ["Django", "Ruby on Rails", "React", "Laravel"],
    answer: "React"
  },
  {
    question: "What does API stand for?",
    options: ["Application Programming Interface", "Advanced Protocol Integration", "Automated Program Interaction", "Application Process Indicator"],
    answer: "Application Programming Interface"
  },
  {
    question: "In object-oriented programming, what is encapsulation?",
    options: ["The ability of an object to take on many forms", "The hiding of data and methods within an object", "The process of creating new objects", "The mechanism of building new classes from existing ones"],
    answer: "The hiding of data and methods within an object"
  },
  {
    question: "Which HTML tag is used for creating an unordered list?",
    options: ["<ol>", "<ul>", "<li>", "<dl>"],
    answer: "<ul>"
  },
  {
    question: "What is the result of '5' + 3 in JavaScript?",
    options: ["8", "53", "Error", "Undefined"],
    answer: "53"
  }
];

// Initialize game variables
let score = 0;
let currentQuestionIndex = 0;
let answered = false; // To prevent multiple answers per question

// DOM Elements
const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-button');

// Function to display the question and options
function displayQuestion() {
    answered = false;
    nextButton.style.display = 'none';
    optionsContainer.innerHTML = ''; // Clear previous options

    if (currentQuestionIndex >= questions.length) {
        endQuiz();
        return;
    }

    const currentQuestion = questions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;

    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.classList.add('option-button');
        button.textContent = option;
        button.addEventListener('click', () => checkAnswer(button, option, currentQuestion.answer));
        optionsContainer.appendChild(button);
    });
}

// Function to check the answer
function checkAnswer(selectedButton, selectedOption, correctAnswer) {
    if (answered) return; // Prevent answering multiple times
    answered = true;

    if (selectedOption === correctAnswer) {
        selectedButton.classList.add('correct');
        score++;
    } else {
        selectedButton.classList.add('incorrect');
        // Highlight the correct answer
        Array.from(optionsContainer.children).forEach(button => {
            if (button.textContent === correctAnswer) {
                button.classList.add('correct');
            }
        });
    }

    // Disable all option buttons after an answer is selected
    Array.from(optionsContainer.children).forEach(button => {
        button.disabled = true;
    });

    nextButton.style.display = 'block';
}

// Function to go to the next question
function nextQuestion() {
    currentQuestionIndex++;
    displayQuestion();
}

// Function to end the quiz
function endQuiz() {
    questionElement.textContent = `Quiz Finished! Your final score is: ${score} out of ${questions.length}`;
    optionsContainer.innerHTML = '';
    nextButton.style.display = 'none';
}

// Event listener for the next button
nextButton.addEventListener('click', nextQuestion);

// Initial call to display the first question
displayQuestion();
