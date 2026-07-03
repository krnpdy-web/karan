import noProjectImg from "../assets/no-projects.png"

export default function NoProject({clickH}) {
    return (<div className="text-center">
        <img
          src={noProjectImg}
          alt="No Project"
          className="w-20 mx-auto mb-6"
        />

        <h2 className="text-3xl font-bold text-stone-700">
          No Project Selected
        </h2>

        <p className="mt-4 text-stone-500">
          Select a project or get started with a new one
        </p>

        <button onClick={clickH} className="mt-8 rounded-md bg-stone-800 px-6 py-3 text-stone-200 hover:bg-stone-950 transition">
          Create new project
        </button>
      </div>)
}