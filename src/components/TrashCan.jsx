export default function TrashCan({trashs,}) {
    return(
        <section>
            <div className="ml-[250px] p-10">
                <h1 className="text-4xl font-bold mb-8 ">휴지통</h1>
            {trashs.length === 0 && 
                <p>비어져 있습니다.</p>
            }

            {trashs.length > 0 && 
                trashs.map((project) => (
                    <div key={project.id}>
                        {project.title}
                    </div>
                ))
            }
            </div>
        </section>
    );
}