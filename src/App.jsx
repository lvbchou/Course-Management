import { Routes, Route, Navigate } from "react-router-dom";
import Bar from "./Components/Bar";
import Course from "./Page/Course";
import About from "./Page/About";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Bar />
      <Routes>
        <Route path="/" element={<Navigate to="/courses" replace />} />
        <Route path="/courses" element={<Course />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}
