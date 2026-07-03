import {useRef} from 'react'

export default function SelectedProject({projects, selectedProject, deleteProject, addTask, deleteTask}) {
  const input = useRef();
  return (
    <div className="w-full max-w-4xl mx-auto mt-16 px-8">

      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold text-stone-700">
            {selectedProject.title}
          </h1>

          <p className="mt-2 text-stone-400">
            {selectedProject.dueDate}
          </p>
        </div>

        <button onClick={()=> deleteProject(selectedProject.id)} className="text-stone-600 hover:text-red-600 transition-colors">
          Delete
        </button>
      </div>

      {/* Description */}
      <div className="mt-8 space-y-4 text-stone-700">
        <p className="whitespace-pre-wrap">{selectedProject.description}</p>
      </div>

      <hr className="my-8 border-stone-300" />

      {/* Tasks */}
      <section>
        <h2 className="text-3xl font-bold text-stone-700">
          Tasks
        </h2>

        <div className="mt-6 flex gap-4">
          <input
            ref={input}
            type="text"
            placeholder="New Task"
            className="w-72 rounded bg-stone-200 px-3 py-2 outline-none focus:ring-2 focus:ring-stone-500"
          />

          <button onClick={()=> {addTask(input.current.value);
                                  input.current.value = ""
          }} className="text-stone-700 hover:text-stone-950">
            Add Task
          </button>
        </div>

        <div className="mt-8 rounded-md bg-stone-100 p-4">
  {selectedProject.tasks.length === 0 ? (
    <p className="text-stone-500">
      This project does not have any tasks yet.
    </p>
  ) : (
    <ul className="space-y-4">
      {selectedProject.tasks.map(task => (
        <li
          key={task.id}
          className="flex items-center justify-between"
        >
          <span>{task.text}</span>

          <button
            onClick={() => deleteTask(task.id)}
            className="text-stone-600 hover:text-red-600"
          >
            Clear
          </button>
        </li>
      ))}
    </ul>
  )}
</div>
      </section>

    </div>
  );
}