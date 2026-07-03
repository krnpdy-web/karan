import { useState } from "react";
export default function NewProject({clickH, onSave, projects, selectedProject}) {
const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [dueDate, setDueDate] = useState("");

function handleSave() {
  onSave({
    id: crypto.randomUUID(),
    title,
    description,
    dueDate,
    tasks: [],
  })
  clickH();
}

  return (
    <div className="w-full max-w-3xl mx-auto mt-20 px-8">
      {/* Buttons */}
      <div className="flex justify-end gap-4 mb-8">
        <button onClick={clickH}  className="text-stone-700 hover:text-stone-950">
          Cancel
        </button>

        <button onClick={handleSave} className="bg-stone-800 text-stone-100 px-6 py-2 rounded-md hover:bg-stone-950 transition">
          Save
        </button>
      </div>

      {/* Title */}
      <div className="mb-6">
        <label className="block mb-2 text-sm font-bold uppercase text-stone-600">
          Title
        </label>

        <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
          type="text"
          className="w-full border-b-2 border-stone-400 bg-stone-200 p-2 outline-none focus:border-stone-700"
        />
      </div>

      {/* Description */}
      <div className="mb-6">
        <label className="block mb-2 text-sm font-bold uppercase text-stone-600">
          Description
        </label>

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="4"
          className="w-full bg-stone-200 p-2 outline-none border-b-2 border-stone-400 resize-none focus:border-stone-700"
        ></textarea>
      </div>

      {/* Due Date */}
      <div>
        <label className="block mb-2 text-sm font-bold uppercase text-stone-600">
          Due Date
        </label>

        <input
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          type="date"
          className="w-full bg-stone-200 p-2 border-b-2 border-stone-400 outline-none focus:border-stone-700"
        />
      </div>
    </div>
  );
}