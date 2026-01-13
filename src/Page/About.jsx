import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faGraduationCap,
  faCubes,
  faBolt,
  faDatabase,
  faRoute,
  faCircleCheck,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

function TechCard({ icon, title, desc }) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-primary-50 p-3 text-primary-600">
          <FontAwesomeIcon icon={icon} />
        </div>
        <div>
          <div className="font-bold text-slate-900">{title}</div>
          <div className="text-sm text-slate-600">{desc}</div>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const nav = useNavigate();

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <button
        onClick={() => nav("/courses")}
        className="mb-8 inline-flex items-center gap-2 rounded-xl bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-700 hover:bg-primary-100"
      >
        <FontAwesomeIcon icon={faArrowLeft} />
        Back to Courses
      </button>

      <div className="mx-auto max-w-3xl text-center">
        <div className="mx-auto mb-5 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary-500 text-white shadow-sm">
          <FontAwesomeIcon icon={faGraduationCap} className="text-3xl" />
        </div>

        <h1 className="text-4xl font-extrabold text-slate-900">Course Management Application</h1>
        <p className="mt-3 text-slate-600">
          This is a modern React application that helps you manage your course list efficiently.
          Built with the latest React techniques.
        </p>

        <h2 className="mt-10 text-xl font-extrabold text-slate-900">Technologies Used</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <TechCard
            icon={faCubes}
            title="React Function Components"
            desc="Build with function components, split components clearly."
          />
          <TechCard
            icon={faBolt}
            title="Hooks: useState, useEffect, useMemo, useCallback"
            desc="Manage state, save localStorage, optimize calculations and handlers."
          />
          <TechCard
            icon={faDatabase}
            title="Save data with localStorage"
            desc="Automatically save/load data; no loss when reload."
          />
          <TechCard
            icon={faRoute}
            title="React Router to navigate"
            desc="Navigate between /courses and /about."
          />
        </div>

        <div className="mt-8 rounded-2xl border bg-white p-6 text-left shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <FontAwesomeIcon icon={faCircleCheck} className="text-primary-600" />
            <h3 className="text-lg font-extrabold text-slate-900">Tính năng chính</h3>
          </div>

          <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700">
            <li>Add new course with full information</li>
            <li>Delete unnecessary courses</li>
            <li>Automatically save data to localStorage</li>
            <li>Data does not get lost when reloading the page</li>
            <li>Display total number of courses with useMemo</li>
            <li>Optimize performance with useCallback</li>
            <li>Beautiful interface with TailwindCSS</li>
            <li>Icons directly with FontAwesome</li>
          </ul>
        </div>

        <button
          onClick={() => nav("/courses")}
          className="mt-10 inline-flex items-center gap-2 rounded-xl bg-primary-500 px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-primary-600"
        >
          <FontAwesomeIcon icon={faArrowRight} />
          Start managing courses
        </button>
      </div>
    </div>
  );
}
