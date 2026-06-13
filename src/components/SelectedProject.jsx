export default function SelectedProject({project, onSendTrash}) {
  return (
    <div className="ml-[250px] p-10">
      <header className="mb-8">
        <div className="flex justify-between items-center w-full">
          <h1 className="text-4xl font-bold">
            {project.title}
          </h1>
          <button
            className="text-xl h-full"
            onClick={onSendTrash}
          >
            삭제
          </button>
        </div>
      </header>
      <p>
        {project.description}
      </p>
    </div>
  );
}
