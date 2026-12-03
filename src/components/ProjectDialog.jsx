
import { useEffect, useId, useRef } from 'react';
import Icon from './Icon';

export default function ProjectDialog({
    project,
    onClose
}) {
    const ref = useRef(null);
    const titleId = useId();
    const open = Boolean(project);

    useEffect(() => {
        const dialog = ref.current;

        if (!dialog) return;

        if (open && !dialog.open) {
            dialog.showModal();
        }

        if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    const tags =
        project?.tags ||
        (project?.language ? [project.language] : []);

    return (
        <dialog
            ref={ref}
            className="project-dialog"
            aria-labelledby={titleId}
            onCancel={e => {
                e.preventDefault();
                onClose();
            }}
            onClick={e => {
                if (e.target === e.currentTarget) {
                    onClose();
                }
            }}
        >
            {project && (
                <div className="dialog-inner">

                    <button
                        className="icon-button dialog-close"
                        type="button"
                        onClick={onClose}
                        aria-label="Đóng chi tiết"
                    >
                        <Icon name="close" />
                    </button>

                    <div className="eyebrow">
                        {project.category || 'GITHUB REPOSITORY'}
                    </div>

                    <h2 id={titleId}>
                        {project.name}
                    </h2>

                    <p>
                        {project.description ||
                            'Kho mã nguồn chưa có mô tả.'}
                    </p>

                    {project.detail && (
                        <>
                            <h3>Nội dung dự án</h3>
                            <p>{project.detail}</p>
                        </>
                    )}

                    {tags.length > 0 && (
                        <ul className="tags">
                            {tags.map(tag => (
                                <li key={tag}>{tag}</li>
                            ))}
                        </ul>
                    )}

                    {project.html_url && (
                        <a
                            className="button primary"
                            href={project.html_url}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Xem trên GitHub
                            <Icon name="external" size={18} />
                        </a>
                    )}

                </div>
            )}
        </dialog>
    );
}
