const KEY = "course_manager_courses_v1";

export const loadCourses = () => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveCourses = (courses) => {
  localStorage.setItem(KEY, JSON.stringify(courses));
};
