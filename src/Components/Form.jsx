import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faIdBadge,
  faBookOpen,
  faUser,
  faUsers,
  faClock,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";

export default function Form({ onAdd }) {
  // Course (ID - Name), Teacher
  const [courseId, setCourseId] = useState("");
  const [name, setName] = useState("");
  const [teacher, setTeacher] = useState("");

  // Students
  const [students, setStudents] = useState("");
  const [studentsTouched, setStudentsTouched] = useState(false);

  //students errors
  const studentsError = useMemo(() => {
    if (!studentsTouched) return "";

    const s = String(students).trim();
    if (s === "") return "Integer number is required";
    if (!/^\d+$/.test(s)) return "Integer number is required";

    const n = Number(s);
    if (!Number.isInteger(n) || n <= 0) return "Integer number is required";

    return "";
  }, [students, studentsTouched]);

  // Duration
  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [durationTouched, setDurationTouched] = useState(false);

  //duration errors
  const hoursError = useMemo(() => {
    if (!durationTouched) return "";

    const h = String(hours).trim();
    if (h === "") return "Hours is required";
    if (!/^\d+$/.test(h)) return "Positive integer is required";

    const val = Number(h);
    if (!Number.isInteger(val) || val < 0) return "HPositive integer is required";

    return "";
  }, [hours, durationTouched]);

  const minutesError = useMemo(() => {
    if (!durationTouched) return "";

    const m = String(minutes).trim();
    if (m === "") return "Minutes is required";
    if (!/^\d+$/.test(m)) return "Integer from 0 to 59 is required";

    const val = Number(m);
    if (!Number.isInteger(val) || val < 0 || val > 59)
      return "Integer from 0 to 59 is required";

    return "";
  }, [minutes, durationTouched]);

  const valid = useMemo(() => {
    const okId = courseId.trim().length > 0;
    const okName = name.trim().length > 0;
    const okTeacher = teacher.trim().length > 0;

    const okStudents = studentsError === "";

    const okHours = hoursError === "";
    const okMinutes = minutesError === "";

    // Not touched then error = "" -> still need to check input has been entered
    const hasHours = String(hours).trim() !== "";
    const hasMinutes = String(minutes).trim() !== "";

    return (
      okId &&
      okName &&
      okTeacher &&
      okStudents &&
      hasHours &&
      hasMinutes &&
      okHours &&
      okMinutes
    );
  }, [
    courseId,
    name,
    teacher,
    studentsError,
    hoursError,
    minutesError,
    hours,
    minutes,
  ]);

  const submit = (e) => {
    e.preventDefault();

    setStudentsTouched(true);
    setDurationTouched(true);
    if (!valid) return;

    const duration = `${Number(hours)} giờ ${Number(minutes)} phút`;

    onAdd({
      courseId: courseId.trim(),
      name: name.trim(),
      teacher: teacher.trim(),
      students: Number(students),
      duration,
      hours: Number(hours),
      minutes: Number(minutes),
    });

    // reset
    setCourseId("");
    setName("");
    setTeacher("");
    setStudents("");
    setStudentsTouched(false);

    setHours("");
    setMinutes("");
    setDurationTouched(false);
  };

  return (
    <section className="rounded-2xl border bg-white p-6 shadow-sm">
      {/* Title */}
      <div className="mb-5 flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#4895ef]/10 text-[#4895ef]">
          <FontAwesomeIcon icon={faPlus} />
        </span>
        <h3 className="text-xl font-extrabold text-slate-900">Add new course</h3>
      </div>

      <form onSubmit={submit} className="space-y-6">
        {/* ROW 1 */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Course ID */}
          <label>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
              <FontAwesomeIcon icon={faIdBadge} className="text-[#4895ef]" />
              ID course
            </div>
            <input
              className="w-full rounded-2xl border px-5 py-3 focus:border-[#4895ef] focus:outline-none focus:ring-2 focus:ring-[#4895ef]/30"
              placeholder="Ex: CS101"
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
            />
          </label>

          {/* Course name */}
          <label>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
              <FontAwesomeIcon icon={faBookOpen} className="text-[#4895ef]" />
              Course name
            </div>
            <input
              className="w-full rounded-2xl border px-5 py-3 focus:border-[#4895ef] focus:outline-none focus:ring-2 focus:ring-[#4895ef]/30"
              placeholder="Ex: React Programming"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          {/* Teacher */}
          <label>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
              <FontAwesomeIcon icon={faUser} className="text-[#4895ef]" />
              Name of teacher
            </div>
            <input
              className="w-full rounded-2xl border px-5 py-3 focus:border-[#4895ef] focus:outline-none focus:ring-2 focus:ring-[#4895ef]/30"
              placeholder="Ex: ABC"
              value={teacher}
              onChange={(e) => setTeacher(e.target.value)}
            />
          </label>
        </div>

        {/* ROW 2 */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Students */}
          <label>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
              <FontAwesomeIcon icon={faUsers} className="text-[#4895ef]" />
              Number of students
            </div>

            <input
              type="text"
              inputMode="numeric"
              className={`w-full rounded-2xl border px-5 py-3 focus:outline-none focus:ring-2 ${
                studentsError
                  ? "border-red-400 focus:border-red-400 focus:ring-red-200"
                  : "focus:border-[#4895ef] focus:ring-[#4895ef]/30"
              }`}
              placeholder="Ex: 40"
              value={students}
              onChange={(e) => setStudents(e.target.value)}
              onBlur={() => setStudentsTouched(true)}
            />

            {studentsError && (
              <p className="mt-2 text-sm font-medium text-red-500">{studentsError}</p>
            )}
          </label>

          {/* Duration (hours + mins) */}
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
              <FontAwesomeIcon icon={faClock} className="text-[#4895ef]" />
              Duration
            </div>

            <div className="flex gap-3">
              {/* Hours */}
              <div className="w-1/2">
                <input
                  type="text"
                  inputMode="numeric"
                  className={`w-full rounded-2xl border px-5 py-3 focus:outline-none focus:ring-2 ${
                    hoursError
                      ? "border-red-400 focus:border-red-400 focus:ring-red-200"
                      : "focus:border-[#4895ef] focus:ring-[#4895ef]/30"
                  }`}
                  placeholder="Ex: 28"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  onBlur={() => setDurationTouched(true)}
                />
                <p className="mt-1 text-xs text-slate-500">hours</p>
                {hoursError && (
                  <p className="mt-1 text-sm font-medium text-red-500">{hoursError}</p>
                )}
              </div>

              {/* Minutes */}
              <div className="w-1/2">
                <input
                  type="text"
                  inputMode="numeric"
                  className={`w-full rounded-2xl border px-5 py-3 focus:outline-none focus:ring-2 ${
                    minutesError
                      ? "border-red-400 focus:border-red-400 focus:ring-red-200"
                      : "focus:border-[#4895ef] focus:ring-[#4895ef]/30"
                  }`}
                  placeholder="Ex: 30"
                  value={minutes}
                  onChange={(e) => setMinutes(e.target.value)}
                  onBlur={() => setDurationTouched(true)}
                />
                <p className="mt-1 text-xs text-slate-500">mins</p>
                {minutesError && (
                  <p className="mt-1 text-sm font-medium text-red-500">
                    {minutesError}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Blank column */}
          <div className="hidden lg:block" />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={!valid}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold transition ${
            valid
              ? "bg-[#4895ef] text-white hover:bg-[#3f86d6]"
              : "cursor-not-allowed bg-slate-200 text-slate-500"
          }`}
        >
          <FontAwesomeIcon icon={faPlus} />
          Add
        </button>
      </form>
    </section>
  );
}
