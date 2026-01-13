import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrash,
  faUser,
  faUsers,
  faClock,
  faIdBadge,
} from "@fortawesome/free-solid-svg-icons";

export default function Card({ course, onDelete }) {
  return (
    <div className="relative max-w-md rounded-2xl border bg-white p-5 shadow-sm">
      {/* Delete button */}
      <button
        onClick={() => onDelete(course.id)}
        className="absolute right-4 top-4 p-2 text-slate-400 hover:text-red-500"
        title="Remove course"
      >
        <FontAwesomeIcon icon={faTrash} />
      </button>

      {/* Header: ID Course - Course name */} 
      <h4 className="mb-4 pr-10 text-lg font-extrabold text-slate-900">
        {course.courseId} - {course.name}
      </h4>

      <div className="space-y-2 text-sm text-slate-700">
        {/* Teacher */}
        <div className="flex items-center gap-2">
          <FontAwesomeIcon icon={faUser} className="text-[#4895ef]" />
          <span>{course.teacher}</span>
        </div>

        {/* Students */}
        <div className="flex items-center gap-2">
          <FontAwesomeIcon icon={faUsers} className="text-[#4895ef]" />
          <span>{course.students} students</span>
        </div>

        {/* Duration */}
        <div className="flex items-center gap-2">
          <FontAwesomeIcon icon={faClock} className="text-[#4895ef]" />
          <span>{course.duration}</span>
        </div>
      </div>
    </div>
  );
}
