import { useCallback, useEffect, useMemo, useState } from "react";
import Form from "../Components/Form";
import List from "../Components/List";
import { loadCourses, saveCourses } from "../utils/storage";

export default function Course() {
  const [courses, setCourses] = useState(() => loadCourses());

  useEffect(() => {
    saveCourses(courses);
  }, [courses]);

  const total = useMemo(() => courses.length, [courses]);

  const addCourse = useCallback((course) => {
    setCourses((prev) => [{ ...course, id: Date.now() }, ...prev]);
  }, []);

  const deleteCourse = useCallback((id) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-4xl font-extrabold text-slate-900">Course Management</h1>
      <p className="mt-1 text-slate-600">Manage your course list easily</p>

      <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#eef4ff] px-4 py-2 text-sm font-semibold text-[#3f86d6]">
        Total course: <span className="font-extrabold text-slate-900">{total}</span> courses
      </div>

      <div className="mt-8 space-y-8">
        <Form onAdd={addCourse} />

        <div>
          <h2 className="mb-4 text-xl font-bold text-slate-900">List of courses</h2>
          <List courses={courses} onDelete={deleteCourse} />
        </div>
      </div>
    </div>
  );
}
