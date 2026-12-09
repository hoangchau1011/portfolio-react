import { formatRepoDate } from '../data/filterRepos';
import { useEffect, useId, useRef } from 'react';
import Icon from './Icon';

export default function ProjectDialog({
    project,
    onClose
}) {
    const ref = useRef(null);
    const closeTimer = useRef(null);
    const titleId = useId();
    const open = Boolean(project);

    useEffect(() => {
        const dialog = ref.current;

        if (!dialog) return;

        if (open && !dialog.open) {
            dialog.classList.remove('is-closing');
            dialog.showModal();
        }

        if (!open && dialog.open) {
            dialog.close();
            dialog.classList.remove('is-closing');
        }

        return () => {
            clearTimeout(closeTimer.current);
            closeTimer.current = null;
        };
    }, [open]);

    function handleClose() {
        const dialog = ref.current;

        if (!dialog || closeTimer.current !== null) {
            return;
        }

        if (
            window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches
        ) {
            onClose();
            return;
        }

        dialog.classList.add('is-closing');

        closeTimer.current = setTimeout(() => {
            closeTimer.current = null;
            onClose();
        }, 160);
    }

    const tags = project?.tags ||
        (project?.language ? [project.language] : []);

    return (
        <dialog
            ref={ref}
            className="project-dialog upgraded-dialog"
            aria-labelledby={titleId}
            onCancel={e => {
                e.preventDefault();
                handleClose();
            }}
            onClick={e => {
                if (e.target === e.currentTarget) {
                    handleClose();
                }
            }}
        >
            {project && (
                <div className="dialog-content">

                    <div className="dialog-banner">

                        <button
                            className="icon-button dialog-close"
                            type="button"
                            onClick={handleClose}
                            aria-label="Đóng cửa sổ"
                        >
                            <Icon name="close" />
                        </button>

                        <div className="eyebrow">
                            {project.category ||
                                'GITHUB REPOSITORY'}
                        </div>

                        <div className="dialog-symbol">
                            <Icon
                                name={project.icon || 'github'}
                                size={40}
                            />
                        </div>

                        <h2 id={titleId}>
                            {project.name}
                        </h2>

                        <p>
                            {project.description ||
                                'Chưa có mô tả.'}
                        </p>

                        <ul className="tags">
                            {tags.map(tag => (
                                <li key={tag}>{tag}</li>
                            ))}
                        </ul>

                    </div>

                    <div className="dialog-details">

                        {project.detail && (
                            <div className="detail-block">
                                <h3>Giới thiệu dự án</h3>
                                <p>{project.detail}</p>
                            </div>
                        )}

                        {project.objective && (
                            <div className="detail-block">
                                <h3>Mục tiêu dự án</h3>
                                <p>{project.objective}</p>
                            </div>
                        )}

                        {project.process?.length > 0 && (
                            <div className="detail-block">

                                <h3>Quy trình thực hiện</h3>

                                <ol className="project-process">
                                    {project.process.map(
                                        (step, index) => (
                                            <li key={index}>
                                                <span>
                                                    {String(index + 1)
                                                        .padStart(2, '0')}
                                                </span>

                                                {step}
                                            </li>
                                        )
                                    )}
                                </ol>

                            </div>
                        )}

                        {project.result && (
                            <div className="detail-block">
                                <h3>Kết quả đạt được</h3>

                                <div className="project-result">
                                    {project.result}
                                </div>
                            </div>
                        )}


                        {(project.created_at || project.updated_at) && (

                            <div className="detail-block">

                                <h3>Thông tin repository</h3>

                                <div className="repo-detail-info">

                                    <div>
                                        <span>Trạng thái</span>
                                        <strong>
                                            {project.private ? 'Private' : 'Public'}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Ngôn ngữ</span>
                                        <strong>
                                            {project.language || 'Chưa xác định'}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Ngày tạo</span>
                                        <strong>
                                            {formatRepoDate(project.created_at)}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Cập nhật lần cuối</span>
                                        <strong>
                                            {formatRepoDate(project.updated_at)}
                                        </strong>
                                    </div>

                                </div>

                            </div>

                        )}


                        <div className="dialog-footer">

                            {project.html_url && (
                                <a
                                    className="button primary"
                                    href={project.html_url}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <Icon name="github" size={18} />
                                    Xem trên GitHub
                                </a>
                            )}

                            <button
                                className="button secondary"
                                type="button"
                                onClick={handleClose}
                            >
                                Đóng
                            </button>

                        </div>

                    </div>

                </div>
            )}
        </dialog>
    );
}
