export default function ProjectsSidebar({projects, onSelectProject, onSelectTrashCan,}) {

  return (
  <aside className="flex flex-col w-[250px] bg-black fixed text-white p-5 h-screen top-0 left-0">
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
    <div className="bg-gray-500 mt-auto h-14 rounded-2xl flex justify-center items-center">
      <button 
        className="text-xl w-full h-full"
        onClick={onSelectTrashCan}
      >
        쓰레기통
      </button>
    </div>
  </aside>
  );
}
