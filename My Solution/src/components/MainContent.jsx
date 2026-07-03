
import NewProject from "./NewProject"
import NoProject from "./NoProject"
import SelectedProject from "./SelectedProject"

export default function MainContent({newProject,newClickH, onSave, selectedProject, projects, deleteProject, addTask, deleteTask}){
    
    return(
    <main className="flex-1 bg-stone-100 flex items-center justify-center">
       {!newProject && !selectedProject && <NoProject clickH={newClickH} />} 
        {newProject && !selectedProject && <NewProject onSave={onSave} clickH={newClickH}/>}
        {!newProject && selectedProject && <SelectedProject deleteTask={deleteTask} addTask={addTask} deleteProject={deleteProject} projects={projects} selectedProject={selectedProject}/>}
      </main>
      ) 
}