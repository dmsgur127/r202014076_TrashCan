import { useState } from 'react';

import NoProjectSelected from './components/NoProjectSelected.jsx';
import ProjectsSidebar from './components/ProjectsSidebar.jsx';
import SelectedProject from './components/SelectedProject.jsx';
import TrashCan from './components/TrashCan.jsx';

function App() {
  const [projectsState, setProjectsState] = useState({
    selectedProjectId: undefined,
    projects: [
      { id: 1, title: '독서하기', description: '데미안 읽기' },
      { id: 2, title: '과제하기', description: '리액트 공부하기' },
      { id: 3, title: '운동하기', description: '동네 조깅하기' }
    ],
  });

  function handleSelectProject(id) {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        selectedProjectId: id,
      };
    });
  }

  function handelSelectTrashCan() {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        selectedProjectId: 'trashCan', 
      };
    });
  }

  const selectedProject = projectsState.projects.find(
    (project) => project.id === projectsState.selectedProjectId
  );

  let content = (<SelectedProject project={selectedProject}/>);

  if (projectsState.selectedProjectId === undefined) {
    content = <NoProjectSelected />;
  }

  if (projectsState.selectedProjectId === 'trashCan') {
    content = <TrashCan />;
  }
  return (
    <main>
      <ProjectsSidebar
        projects={projectsState.projects}
        onSelectProject={handleSelectProject}
        onSelectTrashCan={handelSelectTrashCan}
      />
      {content}
    </main>
  );
}

export default App;
