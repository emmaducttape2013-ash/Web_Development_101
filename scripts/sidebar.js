// =================================
// Sidebar completion indicators
// =================================

function updateSidebarProgress() {

  const progress = getProgress();

  const links = document.querySelectorAll(
    "#quarto-sidebar a[href]"
  );

  links.forEach(function(link) {

    const pathname = new URL(
      link.href,
      window.location.href
    ).pathname;

    // Extract the module and lesson numbers

    const match = pathname.match(
      /module-(\d{2})\/lesson-(\d{2})\.html$/
    );

    if (!match) {
      return;
    }

    const lessonID = `${match[1]}-${match[2]}`;

    const isComplete = progress[lessonID] === true;

    // Apply or remove the completed class

    link.classList.toggle(
      "sidebar-lesson-completed",
      isComplete
    );

    // Remove any previous indicator

    link.querySelector(".sidebar-completion-mark")?.remove();

    // Add an indicator to completed lessons

    if (isComplete) {

      const mark = document.createElement("span");

      mark.className = "sidebar-completion-mark";

      mark.textContent = " ✓";

      mark.setAttribute("aria-label", "Completed");

      link.appendChild(mark);

    }

  });

}


// Initialize sidebar indicators

updateSidebarProgress();

window.addEventListener("pageshow", updateSidebarProgress);

window.addEventListener("storage", updateSidebarProgress);