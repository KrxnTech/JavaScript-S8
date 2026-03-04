// DOM Elements
const assignmentsContainer = document.getElementById('assignments');
const addAssignmentButton = document.getElementById('add-assignment');
const calculateGradeButton = document.getElementById('calculate-grade');
const resultDisplay = document.getElementById('result');

// Function to add a new assignment input row
function addAssignmentRow() {
    const newAssignmentInput = document.createElement('div');
    newAssignmentInput.classList.add('assignment-input');
    newAssignmentInput.innerHTML = `
        <input type="text" placeholder="Assignment Name" class="assignment-name">
        <input type="number" placeholder="Score (e.g., 90)" class="assignment-score">
        <input type="number" placeholder="Weight (e.g., 20%)" class="assignment-weight">
    `;
    assignmentsContainer.appendChild(newAssignmentInput);
}

// Function to calculate the grade
function calculateGrade() {
    let totalWeightedScore = 0;
    let totalWeight = 0;
    let hasWeights = false;

    const assignmentInputs = document.querySelectorAll('.assignment-input');
    assignmentInputs.forEach(inputRow => {
        const score = parseFloat(inputRow.querySelector('.assignment-score').value);
        let weight = parseFloat(inputRow.querySelector('.assignment-weight').value);

        if (!isNaN(score)) {
            if (!isNaN(weight) && weight > 0) {
                hasWeights = true;
                totalWeightedScore += score * (weight / 100);
                totalWeight += weight;
            } else if (!hasWeights) {
                // If no weights are provided for any assignment, treat as simple average
                totalWeightedScore += score;
                totalWeight++;
            }
        }
    });

    let finalGrade = 0;
    if (totalWeight > 0) {
        if (hasWeights) {
            finalGrade = (totalWeightedScore / totalWeight) * 100;
        } else {
            finalGrade = totalWeightedScore / totalWeight; // Simple average
        }
    }

    if (!isNaN(finalGrade) && totalWeight > 0) {
        resultDisplay.textContent = `Your Estimated Grade: ${finalGrade.toFixed(2)}%`;
    } else {
        resultDisplay.textContent = 'Please enter valid scores and/or weights.';
    }
}

// Event Listeners
addAssignmentButton.addEventListener('click', addAssignmentRow);
calculateGradeButton.addEventListener('click', calculateGrade);

