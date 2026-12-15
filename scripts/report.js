// =================================
// Export course progress
// =================================

function exportProgressReport() {

  const progress = getProgress();

  const completed = COURSE_LESSONS.filter(
    lesson => progress[lesson.id] === true
  );

  const total = COURSE_LESSONS.length;

  const percentage = Math.round(
    (completed.length / total) * 100
  );

  const nextLesson = COURSE_LESSONS.find(
    lesson => progress[lesson.id] !== true
  );


  // Create the report header

  const lines = [
    "WEB DEVELOPMENT 101",
    "Course Progress Report",
    "",
    `Generated: ${new Date().toLocaleDateString()}`,
    "",
    `Overall progress: ${percentage}%`,
    `Lessons completed: ${completed.length} of ${total}`,
    "",
    "MODULE PROGRESS",
    "--------------------------------"
  ];


  // Add individual module statistics

  COURSE_MODULES.forEach(function(module) {

    const moduleLessons = COURSE_LESSONS.filter(
      lesson => lesson.module === module.id
    );

    const moduleCompleted = moduleLessons.filter(
      lesson => progress[lesson.id] === true
    ).length;

    lines.push(
      `${module.id} ${module.title}: ${moduleCompleted}/${moduleLessons.length}`
    );

  });


  // Add completed lessons

  lines.push(
    "",
    "COMPLETED LESSONS",
    "--------------------------------"
  );

  completed.forEach(function(lesson) {

    lines.push(`[✓] ${lesson.id}`);

  });


  // Add the next lesson

  if (nextLesson) {

    lines.push(
      "",
      `Next lesson: ${nextLesson.id}`,
      nextLesson.moduleTitle
    );

  } else {

    lines.push("", "Course complete!");

  }


  // Combine all lines into a text document

  const report = lines.join("\n");


  // Create a downloadable file

  const blob = new Blob(
    [report],
    { type: "text/plain;charset=utf-8" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = "webdev101-progress.txt";

  document.body.appendChild(link);

  link.click();

  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);

}


// Connect the download button

const exportButton =
  document.getElementById("export-progress");

if (exportButton) {

  exportButton.addEventListener(
    "click",
    exportProgressReport
  );

}