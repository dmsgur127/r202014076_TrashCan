export default function ProjectsSidebar({projects, onSelectProject,}) {

  return (
  <aside className="w-[250px] bg-black fixed text-white p-5 h-screen top-0 left-0">
    <h2 className="text-xl font-bold uppercase pb-4">
      Your Projects
    </h2>
    <ul>
      {projects.map((project) => (
        <li key={project.id}>
          <button onClick={() => onSelectProject(project.id)}>
            {project.title}
          </button>
        </li>
      ))}
    </ul>
  </aside>
  );
}
