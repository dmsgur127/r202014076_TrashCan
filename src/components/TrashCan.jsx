export default function TrashCan({trashs, onRestoreProject, onDeleteTrash}) {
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
                        <div className="flex items-center gap-2">
                            <button
                                className="text-xl h-full bg-green-500"
                                onClick={() => onRestoreProject(project.id)}
                            >
                                복구
                            </button>
                            <button
                                className="text-xl h-full bg-red-500"
                                onClick={() => onDeleteTrash(project.id)}
                            >
                                완전 삭제
                            </button>
                        </div>
                    </div>
                ))
            }
            </div>
        </section>
    );
}