// =================================
// Course structure
// =================================

const COURSE_MODULES = [
  {
    id: "00",
    title: "Before We Begin",
    lessons: 4
  },
  {
    id: "01",
    title: "Getting Started",
    lessons: 2
  },
  {
    id: "02",
    title: "Learning HTML",
    lessons: 2
  },
  {
    id: "03",
    title: "Learning CSS",
    lessons: 2
  },
  {
    id: "04",
    title: "Website Layouts",
    lessons: 2
  },
  {
    id: "05",
    title: "Meet Quarto",
    lessons: 2
  },
  {
    id: "06",
    title: "Customizing Quarto",
    lessons: 2
  },
  {
    id: "07",
    title: "Your Own Website",
    lessons: 2
  },
  {
    id: "08",
    title: "Going Live",
    lessons: 2
  }
];


// Generate a list of all lessons

const COURSE_LESSONS = COURSE_MODULES.flatMap(module => {

  return Array.from(
    { length: module.lessons },
    (_, index) => {

      const lessonNumber =
        String(index + 1).padStart(2, "0");

      return {
        id: `${module.id}-${lessonNumber}`,
        module: module.id,
        moduleTitle: module.title,
        number: index + 1,
        url: `lessons/module-${module.id}/lesson-${lessonNumber}.html`
      };

    }
  );

});