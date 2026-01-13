import Card from "./Card";

export default function List({ courses, onDelete }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {courses.map((c) => (
        <Card key={c.id} course={c} onDelete={onDelete} />
      ))}
    </div>
  );
}
