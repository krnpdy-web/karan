import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent"
import {useRef, useState} from 'react'


function App() {
  const [newProject, setNewProject] = useState(false)
  const [projects, setProjects] = useState([])
  const [selectedProject, setSelectedProject] = useState(null);

  function addProject(project) {
  setProjects((prevProjects) => [...prevProjects, project]);
}
function deleteProject(id) {
  setProjects(prevProjects =>
    prevProjects.filter(project => project.id !== id)
  );

  setSelectedProject(null);
}

  function newClickH(){
          if(!newProject)setNewProject(true)
          else setNewProject(false)
      }

  function addTask(taskText) {

    if(taskText.trim() === "") return;

    setProjects(prevProjects =>
        prevProjects.map(project =>

            project.id === selectedProject.id

            ? {
                ...project,
                tasks: [
                    ...project.tasks,
                    {
                        id: crypto.randomUUID(),
                        text: taskText
                    }
                ]
            }

            : project
        )
    );

    // Update selectedProject so it stays in sync
    setSelectedProject(prev => ({
        ...prev,
        tasks: [
            ...prev.tasks,
            {
                id: crypto.randomUUID(),
                text: taskText
            }
        ]
    }));
}

function deleteTask(taskId) {
  setProjects(prevProjects =>
    prevProjects.map(project =>
      project.id === selectedProject.id
        ? {
            ...project,
            tasks: project.tasks.filter(task => task.id !== taskId)
          }
        : project
    )
  );

  setSelectedProject(prev => ({
    ...prev,
    tasks: prev.tasks.filter(task => task.id !== taskId)
  }));
}

  return ( <div className="flex  min-h-screen">
    <Sidebar projects={projects} newProject={newProject} newClickH={newClickH} selectedProject={selectedProject}
  onSelectProject={setSelectedProject} />
    <MainContent deleteTask={deleteTask} addTask={addTask} deleteProject={deleteProject} projects={projects} selectedProject={selectedProject} onSave={addProject} newProject={newProject} newClickH={newClickH}  />
    </div>
    
      
    
  );
}

export default App;
