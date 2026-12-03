
import Icon from './Icon';

export default function ProjectCard({
    project,
    onClick
}) {
    const tone =
        project.category === 'Web'
            ? 'web'
            : project.category === 'IoT'
                ? 'iot'
                : 'ai';

    return (
        <article className="project-card">

            <div className={`project-visual ${tone}`}>

                <div className="visual-grid" />

                <span className="project-number">
                    {String(project.id).padStart(2, '0')} / PROJECT
                </span>

                <div className="project-symbol">
                    <Icon name={project.icon} size={39} />
                </div>

                <span className="project-category">
                    {project.category}
                </span>

            </div>

            <div className="project-body">

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <ul className="tags">
                    {project.tags.map(tag => (
                        <li key={tag}>{tag}</li>
                    ))}
                </ul>

                <button
                    className="text-button"
                    type="button"
                    onClick={onClick}
                    aria-label={`Xem chi tiết ${project.name}`}
                >
                    Xem chi tiết
                    <Icon name="arrow" size={17} />
                </button>

            </div>

        </article>
    );
}
