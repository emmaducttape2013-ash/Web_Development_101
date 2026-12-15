// =================================
// Course progress tracking
// =================================

const STORAGE_KEY = "webdev101-progress";


// Retrieve saved progress

function getProgress() {

  try {

    const savedProgress =
      localStorage.getItem(STORAGE_KEY);

    return savedProgress
      ? JSON.parse(savedProgress)
      : {};

  } catch (error) {

    console.error("Unable to load progress:", error);

    return {};

  }

}


// Save updated progress

function saveProgress(progress) {

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(progress)
  );

}


// Initialize lesson completion components

document.querySelectorAll(".lesson-completion")
  .forEach(function(component) {

    const lessonID = component.dataset.lessonId;

    const button =
      component.querySelector(".complete-lesson");

    const message =
      component.querySelector(".completion-message");


    // Update the appearance of the component

    function updateCompletion() {

      const progress = getProgress();

      const isComplete = progress[lessonID] === true;

      component.classList.toggle(
        "completed", isComplete
      );

      if (isComplete) {

        button.textContent = "✓ Completed — Undo";

        message.textContent =
          "Great work! Your progress has been saved.";

      } else {

        button.textContent = "Mark lesson as complete";

        message.textContent = "";

      }

    }


    // Respond to button clicks

    button.addEventListener("click", function() {

      const progress = getProgress();

      if (progress[lessonID] === true) {

        delete progress[lessonID];

      } else {

        progress[lessonID] = true;

      }

      try {

        saveProgress(progress);

        updateCompletion();
        if (typeof updateSidebarProgress === "function") {

  updateSidebarProgress();

}

      } catch (error) {

        message.textContent =
          "Your progress could not be saved. Check your browser settings.";

      }

    });


    // Restore saved progress when the page loads

    updateCompletion();

  });