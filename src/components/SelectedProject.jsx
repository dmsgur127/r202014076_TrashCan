export default function SelectedProject({project,}) {
  return (
    <div className="ml-[250px] p-10">
      <header className="text-4xl font-bold mb-4">
        <div>
          <h1>
            {project.title}
          </h1>
        </div>
      </header>
      <p>
        {project.description}
      </p>
    </div>
  );
}
