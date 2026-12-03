
import { useState } from 'react';
import { profile } from '../data/profile';
import { useRepos } from '../hooks/useRepos';

import Icon from './Icon';
import SectionHeading from './SectionHeading';
import ProjectDialog from './ProjectDialog';

export default function RepoSection() {
    const {
        repos,
        loading,
        error,
        stale,
        retry
    } = useRepos(profile.github);

    const [selected, setSelected] = useState(null);

    return (
        <section
            id="github"
            className="section"
            aria-labelledby="repo-heading"
        >
            <SectionHeading
                number="03"
                id="repo-heading"
                label="MÃ NGUỒN"
                title="GitHub gần đây"
                description="Các kho lưu trữ công khai, đồng bộ trực tiếp từ GitHub."
            >
                <a
                    className="button secondary"
                    href={`https://github.com/${profile.github}?tab=repositories`}
                    target="_blank"
                    rel="noreferrer"
                >
                    Tất cả repository
                    <Icon name="external" size={17} />
                </a>
            </SectionHeading>

            {error && (
                <div className="repo-notice" role="status">

                    <p>
                        {error}

                        {stale
                            ? ' Đang hiển thị dữ liệu đã lưu.'
                            : ' Bạn vẫn có thể truy cập hồ sơ GitHub.'}
                    </p>

                    <button
                        type="button"
                        className="button secondary"
                        onClick={retry}
                        disabled={loading}
                    >
                        <Icon name="refresh" size={16} />
                        Thử lại
                    </button>

                </div>
            )}

            {loading && !repos.length ? (

                <div
                    className="repo-grid"
                    aria-busy="true"
                    aria-label="Đang tải GitHub"
                >
                    {[1, 2, 3].map(n => (
                        <div
                            className="repo-card skeleton"
                            key={n}
                        >
                            <i />
                            <i />
                            <i />
                        </div>
                    ))}
                </div>

            ) : (

                <div className="repo-grid">

                    {repos.slice(0, 6).map(repo => (

                        <article
                            className="repo-card"
                            key={repo.id}
                        >
                            <div className="repo-top">

                                <Icon
                                    name="github"
                                    size={21}
                                />

                                <span>
                                    <Icon
                                        name="star"
                                        size={16}
                                    />
                                    {repo.stargazers_count ?? 0}
                                </span>

                            </div>

                            <h3>{repo.name}</h3>

                            <p>
                                {repo.description ||
                                    'Chưa có mô tả.'}
                            </p>

                            <div className="repo-bottom">

                                <span className="repo-language">
                                    {repo.language || 'Repository'}
                                </span>

                                <button
                                    className="text-button"
                                    type="button"
                                    onClick={() => setSelected(repo)}
                                >
                                    Chi tiết
                                    <Icon
                                        name="arrow"
                                        size={16}
                                    />
                                </button>

                            </div>

                        </article>

                    ))}

                </div>

            )}

            {!loading && !error && !repos.length && (
                <div className="empty-state">
                    <Icon name="github" size={28} />

                    <h3>Chưa có repository</h3>

                    <p>
                        Chưa tìm thấy kho mã nguồn
                        công khai phù hợp.
                    </p>
                </div>
            )}

            <ProjectDialog
                project={selected}
                onClose={() => setSelected(null)}
            />

        </section>
    );
}
