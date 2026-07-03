    export default function Sidebar({newProject ,newClickH, projects , selectedProject,
  onSelectProject}){
    function onclick(){
        newClickH(); 
        onSelectProject(null);
    }
        return (<>
          <aside className="mt-8 w-72 h-screen bg-zinc-950 text-white rounded-tr-2xl p-8">
      <h2 className="mt-8 text-xl font-bold uppercase tracking-wide text-white">
        Your Projects
      </h2>

    

      <button  onClick={newProject ? undefined : onclick
      } className="mt-8 rounded-md bg-zinc-800 px-5 py-2 text-stone-400 hover:bg-zinc-700 hover:text-white transition">
        + Add Project
      </button>
      <ul className="mt-8 space-y-2">

        {projects.map((project)=>  <li key={project.id}><button  onClick={() => {onSelectProject(project)}} className={`w-full rounded-lg border px-4 py-3 text-left transition-all duration-200
${
  selectedProject?.id === project.id
    ? "border-l-8 border-stone-300 text-white shadow-md"
    : " border-stone-300 text-white shadow-md hover:-translate-y-1 hover:shadow-lg hover:border-stone-300 transition-all duration-200"
}`}> 
        {project.title}</button></li>)}
           
    
  
</ul>
    </aside>
    </> )
}
