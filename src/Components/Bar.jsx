import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGraduationCap, faBook, faCircleInfo } from "@fortawesome/free-solid-svg-icons";

export default function Bar() {
  const navClass = ({ isActive }) =>
    [
      "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition",
      isActive
        ? "bg-primary-500 text-white shadow-sm"
        : "text-slate-700 hover:bg-slate-100",
    ].join(" ");

  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <FontAwesomeIcon icon={faGraduationCap} className="text-primary-600 text-xl" />
          <span className="text-lg font-bold text-slate-900">CourseManager</span>
        </div>

        <nav className="flex items-center gap-2">
          <NavLink to="/courses" className={navClass}>
            <FontAwesomeIcon icon={faBook} />
            Course
          </NavLink>

          <NavLink to="/about" className={navClass}>
            <FontAwesomeIcon icon={faCircleInfo} />
            About us
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
