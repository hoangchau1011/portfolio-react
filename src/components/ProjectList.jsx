
import { useState } from 'react';
import ProjectCard from './ProjectCard';
import ProjectDialog from './ProjectDialog';
import Icon from './Icon';

export default function ProjectList({
    projects = [],
    onReset
}) {
    const [selected, setSelected] = useState(null);

    return (
        <>
            {projects.length > 0 ? (

                <div className="project-grid">

                    {projects.map(project => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            onClick={() => setSelected(project)}
                        />
                    ))}

                </div>

            ) : (

                <div className="empty-state">

                    <Icon name="search" size={28} />

                    <h3>Không tìm thấy dự án</h3>

                    <p>
                        Thử từ khóa hoặc lĩnh vực khác.
                    </p>

                    <button
                        className="button secondary"
                        type="button"
                        onClick={onReset}
                    >
                        Xóa bộ lọc
                    </button>

                </div>

            )}

            <ProjectDialog
                project={selected}
                onClose={() => setSelected(null)}
            />
        </>
    );
}
