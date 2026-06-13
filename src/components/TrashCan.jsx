export default function TrashCan({trashs, onRestoreProject}) {
    return(
        <section>
            <div className="ml-[250px] p-10">
                <h1 className="text-4xl font-bold mb-8 ">휴지통</h1>
            {trashs.length === 0 && 
                <p>비어져 있습니다.</p>
            }

            {trashs.length > 0 && 
                trashs.map((project) => (
                    <div 
                        className="flex justify-between items-center w-full border-2 border-black-50"
                        key={project.id}
                    >
                        {project.title}
                        <button
                            className="text-xl h-full bg-green-500"
                            onClick={() => onRestoreProject(project.id)}
                        >
                            복구
                        </button>
                    </div>
                ))
            }
            </div>
        </section>
    );
}