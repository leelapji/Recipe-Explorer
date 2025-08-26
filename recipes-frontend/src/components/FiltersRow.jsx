import { useState } from "react";

const Op = ({ name, value, onChange }) => (
  <div className="flex items-center gap-2">
    <select
      value={value.op}
      onChange={(e) => onChange({ ...value, op: e.target.value })}
      className="border rounded-md px-2 py-1"
    >
      <option value=">=">&gt;=</option>
      <option value="<=">&lt;=</option>
      <option value="=">=</option>
      <option value=">">&gt;</option>
      <option value="<">&lt;</option>
    </select>
    <input
      type="number"
      value={value.num}
      onChange={(e) => onChange({ ...value, num: e.target.value })}
      placeholder={name}
      className="border rounded-md px-2 py-1 w-24"
    />
  </div>
);

export default function FiltersRow({ onApply }) {
  const [title, setTitle] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [rating, setRating] = useState({ op: ">=", num: "" });
  const [calories, setCalories] = useState({ op: "<=", num: "" });
  const [totalTime, setTotalTime] = useState({ op: "<=", num: "" });

  const build = () => {
    const q = {};
    if (title) q.title = title;
    if (cuisine) q.cuisine = cuisine;
    if (rating.num) q.rating = `${rating.op}${rating.num}`;
    if (calories.num) q.calories = `${calories.op}${calories.num}`;
    if (totalTime.num) q.total_time = `${totalTime.op}${totalTime.num}`;
    return q;
  };

  return (
    <div className="flex flex-wrap gap-3 bg-white shadow-md p-4 rounded-lg mb-4">
      <input
        placeholder="Search title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border rounded-md px-3 py-2 flex-1"
      />
      <input
        placeholder="Cuisine (exact)"
        value={cuisine}
        onChange={(e) => setCuisine(e.target.value)}
        className="border rounded-md px-3 py-2 flex-1"
      />
      <Op name="Rating" value={rating} onChange={setRating} />
      <Op name="Calories" value={calories} onChange={setCalories} />
      <Op name="Total time" value={totalTime} onChange={setTotalTime} />
      <button
        className="bg-blue-600 hover:bg-blue-700 text-black font-semibold px-4 py-2 rounded-md"
        onClick={() => onApply(build())}
      >
        Apply Filters
      </button>
    </div>
  );
}
