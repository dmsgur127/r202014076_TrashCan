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
    trash: [],
  });

  function handleSelectProject(id) {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        selectedProjectId: id,
      };
    });
  }

  function handleSelectTrashCan() {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        selectedProjectId: 'trashCan', 
      };
    });
  }

  function handleSendTrash() {
    setProjectsState((prevState) => {
      const sendProject = prevState.projects.find((project) => project.id === prevState.selectedProjectId);

      return {
        ...prevState,
        projects: prevState.projects.filter((project) => project.id !== prevState.selectedProjectId),
        trash: prevState.trash.concat(sendProject),
        selectedProjectId: undefined, 
      };
    });
  }

  function handleRestoreProject(id){
    setProjectsState((prevState) => {
      const restoreProject = prevState.trash.find((trash) => trash.id === id);
      return {
        ...prevState,
        projects: prevState.projects.concat(restoreProject),
        trash: prevState.trash.filter((trash) => trash.id !== id),
        selectedProjectId: 'trashCan',
      };
    });
  }

  function handleDeleteTrash(id){
    setProjectsState((prevState) => {
      return {
        ...prevState,
        trash: prevState.trash.filter((trash) => trash.id !== id),
        selectedProjectId: 'trashCan', 
      };
    });
  }

/* ------------------------------- */

  const selectedProject = projectsState.projects.find(
    (project) => project.id === projectsState.selectedProjectId
  );

  let content = (
    <SelectedProject 
      project={selectedProject}
      onSendTrash={handleSendTrash}
    />
  );

/* ------------------------------- */

  if (projectsState.selectedProjectId === undefined) {
    content = <NoProjectSelected />;
  }

  if (projectsState.selectedProjectId === 'trashCan') {
    content = (
      <TrashCan 
        trashs={projectsState.trash}
        onRestoreProject={handleRestoreProject}
        onDeleteTrash={handleDeleteTrash}
      />);
  }

  return (
    <main>
      <ProjectsSidebar
        projects={projectsState.projects}
        onSelectProject={handleSelectProject}
        onSelectTrashCan={handleSelectTrashCan}
      />
      {content}
    </main>
  );
}

export default App;
