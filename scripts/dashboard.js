// =================================
// Course dashboard
// =================================

function updateDashboard() {

  const dashboard =
    document.querySelector(".course-dashboard");

  if (!dashboard) {
    return;
  }

  // Retrieve saved lesson progress

  const progress = getProgress();


  // Count completed lessons

  const totalLessons = COURSE_LESSONS.length;

  const completedLessons = COURSE_LESSONS.filter(
    lesson => progress[lesson.id] === true
  ).length;


  // Calculate completion percentage

  const percentage = totalLessons > 0
    ? Math.round(
        (completedLessons / totalLessons) * 100
      )
    : 0;


  // Find dashboard elements

  const greeting =
    document.getElementById("dashboard-greeting");

  const message =
    document.getElementById("dashboard-message");

  const percentageText =
    document.getElementById("course-percentage");

  const lessonCount =
    document.getElementById("course-lesson-count");

  const progressFill =
    document.getElementById("course-progress-fill");

  const progressTrack =
    dashboard.querySelector(".course-progress-track");

  const nextTitle =
    document.getElementById("next-lesson-title");

  const nextNumber =
    document.getElementById("next-lesson-number");

  const continueButton =
    document.getElementById("continue-learning");


  // Update progress statistics

  percentageText.textContent = `${percentage}%`;

  lessonCount.textContent =
    `${completedLessons} of ${totalLessons} lessons completed`;

  progressFill.style.width = `${percentage}%`;

  progressTrack.setAttribute(
    "aria-valuenow", percentage
  );


  // Find the first unfinished lesson

  const nextLesson = COURSE_LESSONS.find(
    lesson => progress[lesson.id] !== true
  );


  // Personalize the greeting

  if (!nextLesson) {

    greeting.textContent = "Congratulations!";

    message.textContent =
      "You have completed the entire course!";

    nextTitle.textContent = "Course complete!";

    nextNumber.textContent =
      "You can revisit any lesson whenever you like.";

    continueButton.hidden = true;

  } else {

    continueButton.hidden = false;

    if (completedLessons === 0) {

      greeting.textContent = "Welcome to the course!";

      message.textContent =
        "Your learning journey starts here.";

      continueButton.textContent = "Start learning →";

    } else {

      greeting.textContent = "Welcome back!";

      message.textContent =
        "Every lesson brings you one step closer to building your own website.";

      continueButton.textContent =
        "Continue learning →";

    }

    nextTitle.textContent = nextLesson.moduleTitle;

    nextNumber.textContent =
      `Lesson ${nextLesson.number}`;

    continueButton.href = nextLesson.url;

  }

}


// Initialize the dashboard

updateDashboard();


// Refresh when returning to the homepage

window.addEventListener("pageshow", updateDashboard);

// =================================
// Individual module progress
// =================================

function updateModuleCards() {

  const progress = getProgress();

  document.querySelectorAll(".module-card[data-module-id]")
    .forEach(function(card) {

      const moduleID = card.dataset.moduleId;

      // Find the lessons belonging to this module

      const lessons = COURSE_LESSONS.filter(
        lesson => lesson.module === moduleID
      );

      const total = lessons.length;

      if (total === 0) {
        return;
      }

      // Count completed lessons

      const completed = lessons.filter(
        lesson => progress[lesson.id] === true
      ).length;

      const percentage = (completed / total) * 100;

      // Determine the module status

      let status = "Not started";

      if (completed === total) {
        status = "Completed";
      } else if (completed > 0) {
        status = "In progress";
      }

      // Find or create the progress component

      let progressBox =
        card.querySelector(".module-progress");

      if (!progressBox) {

        progressBox = document.createElement("div");

        progressBox.className = "module-progress";

        card.appendChild(progressBox);

      }

      // Generate the progress bar HTML

      progressBox.innerHTML = `
        <div class="module-progress-track"
             role="progressbar"
             aria-label="Module completion"
             aria-valuemin="0"
             aria-valuemax="100"
             aria-valuenow="${Math.round(percentage)}">

          <div class="module-progress-fill"
               style="width: ${percentage}%">
          </div>

        </div>

        <div class="module-progress-info">

          <span>${completed} of ${total} lessons</span>

          <span class="module-status">${status}</span>

        </div>
      `;

      // Change the appearance of completed modules

      card.classList.toggle(
        "module-completed",
        completed === total
      );

    });

}


// Initialize module progress

updateModuleCards();

window.addEventListener("pageshow", updateModuleCards);

window.addEventListener("storage", updateModuleCards);