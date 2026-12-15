// Find every quiz on the page

document.querySelectorAll(".lesson-quiz")
  .forEach(function(quiz) {

    // Find quiz components

    const checkButton =
      quiz.querySelector(".check-answer");

    const resetButton =
      quiz.querySelector(".reset-quiz");

    const feedback =
      quiz.querySelector(".quiz-feedback");

    const answers =
      quiz.querySelectorAll('input[type="radio"]');


    // Check the selected answer

    checkButton.addEventListener("click", function() {

      const selectedAnswer =
        quiz.querySelector('input[type="radio"]:checked');

      // Make the feedback visible

      feedback.hidden = false;

      // Remove previous feedback styles

      feedback.classList.remove("correct", "incorrect");


      // Check whether an answer was selected

      if (!selectedAnswer) {

        feedback.textContent =
          "Please select an answer first.";

        feedback.classList.add("incorrect");

        return;

      }


      // Determine whether the answer is correct

      const isCorrect =
        selectedAnswer.dataset.correct === "true";

      const explanation =
        selectedAnswer.dataset.feedback;


      // Display the appropriate feedback

      if (isCorrect) {

        feedback.classList.add("correct");

        feedback.textContent =
          "Correct! " + explanation;

      } else {

        feedback.classList.add("incorrect");

        feedback.textContent =
          "Not quite! " + explanation;

      }

    });


    // Clear old feedback when the answer changes

    answers.forEach(function(answer) {

      answer.addEventListener("change", function() {

        feedback.hidden = true;

      });

    });


    // Reset the quiz

    resetButton.addEventListener("click", function() {

      answers.forEach(function(answer) {

        answer.checked = false;

      });

      feedback.hidden = true;

      feedback.textContent = "";

      feedback.classList.remove("correct", "incorrect");

    });

  });