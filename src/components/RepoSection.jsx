
import { useState } from 'react';

import { profile } from '../data/profile';
import { filterRepos } from '../data/filterRepos';
import { useRepos } from '../hooks/useRepos';

import Icon from './Icon';
import SectionHeading from './SectionHeading';
import ProjectDialog from './ProjectDialog';
import GitHubStats from './GitHubStats';

const PAGE_SIZE = 6;

export default function RepoSection() {

    const {
        repos,
        loading,
        error,
        stale,
        retry
    } = useRepos(profile.github);

    const [selected, setSelected] = useState(null);
    const [query, setQuery] = useState('');
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

    const filtered = filterRepos(repos, query);

    const visibleRepos = filtered.slice(
        0,
        visibleCount
    );

    function handleSearch(value) {
        setQuery(value);
        setVisibleCount(PAGE_SIZE);
    }

    function resetSearch() {
        setQuery('');
        setVisibleCount(PAGE_SIZE);
    }

    return (
        <section
            id="github"
            className="section"
            aria-labelledby="repo-heading"
        >

            {/* ===== TIÊU ĐỀ GITHUB ===== */}

            <SectionHeading
                number="03"
                id="repo-heading"
                label="MÃ NGUỒN"
                title="GitHub Dashboard"
                description="Thống kê hoạt động và các repository công khai, đồng bộ từ GitHub."
            >

                <a
                    className="button secondary"
                    href={`https://github.com/${profile.github}?tab=repositories`}
                    target="_blank"
                    rel="noreferrer"
                >
                    Tất cả repository

                    <Icon
                        name="external"
                        size={17}
                    />
                </a>

            </SectionHeading>


            {/* ===== THÔNG BÁO LỖI ===== */}

            {error && (

                <div
                    className="repo-notice"
                    role="status"
                >

                    <p>
                        {error}

                        {stale
                            ? ' Đang hiển thị dữ liệu đã lưu.'
                            : ' Bạn vẫn có thể truy cập hồ sơ GitHub.'
                        }
                    </p>

                    <button
                        type="button"
                        className="button secondary"
                        onClick={retry}
                    >
                        <Icon
                            name="refresh"
                            size={16}
                        />

                        Thử lại
                    </button>

                </div>

            )}


            {/* ===== THỐNG KÊ GITHUB ===== */}

            {!loading && (!error || repos.length > 0) && (

                <GitHubStats repos={repos} />

            )}


            {/* ===== THANH TÌM KIẾM ===== */}

            {repos.length > 0 && (

                <>

                    <div className="github-repo-toolbar">

                        <h3 className="github-repo-heading">
                            Danh sách repository
                        </h3>

                        <div className="repo-search-box">

                            <Icon
                                name="search"
                                size={18}
                            />

                            <input
                                type="search"
                                placeholder="Tìm repository..."
                                aria-label="Tìm repository"
                                value={query}
                                onChange={e =>
                                    handleSearch(e.target.value)
                                }
                            />

                            {query && (

                                <button
                                    className="repo-search-clear"
                                    type="button"
                                    aria-label="Xóa từ khóa tìm kiếm"
                                    onClick={resetSearch}
                                >
                                    <Icon
                                        name="close"
                                        size={16}
                                    />
                                </button>

                            )}

                        </div>

                    </div>


                    {/* SỐ LƯỢNG KẾT QUẢ */}

                    <div className="repo-result-bar">

                        <p
                            className="result-count"
                            aria-live="polite"
                        >
                            Tìm thấy {filtered.length}/
                            {repos.length} repository
                        </p>

                        {query && (

                            <button
                                className="project-reset"
                                type="button"
                                onClick={resetSearch}
                            >
                                <Icon
                                    name="refresh"
                                    size={15}
                                />

                                Đặt lại
                            </button>

                        )}

                    </div>

                </>

            )}


            {/* ===== LOADING SKELETON ===== */}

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

                /* ===== DANH SÁCH REPOSITORY ===== */

                <div className="repo-grid">

                    {visibleRepos.map(repo => (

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


                            {/* TÊN REPOSITORY */}

                            <h3>{repo.name}</h3>


                            {/* MÔ TẢ */}

                            <p>
                                {repo.description ||
                                    'Chưa có mô tả.'}
                            </p>


                            {/* NGÔN NGỮ VÀ CHI TIẾT */}

                            <div className="repo-bottom">

                                <span className="repo-language">

                                    {repo.language ||
                                        'Repository'}

                                </span>

                                <button
                                    className="text-button"
                                    type="button"
                                    onClick={() =>
                                        setSelected(repo)
                                    }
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


            {/* ===== KHÔNG TÌM THẤY ===== */}

            {!loading &&
                repos.length > 0 &&
                filtered.length === 0 && (

                    <div className="repo-empty">

                        <div className="repo-empty-icon">
                            <Icon
                                name="search"
                                size={32}
                            />
                        </div>

                        <h3>
                            Không tìm thấy repository
                        </h3>

                        <p>
                            Hãy thử tên repository hoặc
                            từ khóa khác.
                        </p>

                        <button
                            className="button secondary"
                            type="button"
                            onClick={resetSearch}
                        >
                            <Icon
                                name="refresh"
                                size={16}
                            />

                            Xóa từ khóa
                        </button>

                    </div>

                )}


            {/* ===== KHÔNG CÓ REPOSITORY ===== */}

            {!loading &&
                !error &&
                !repos.length && (

                    <div className="empty-state">
                        Chưa có repository công khai phù hợp.
                    </div>

                )}


            {/* ===== XEM THÊM REPOSITORY ===== */}

            {filtered.length > 0 && (

                <div className="repo-pagination">

                    <p>
                        Đang hiển thị {visibleRepos.length}/
                        {filtered.length} repository
                    </p>

                    {visibleCount < filtered.length && (

                        <button
                            className="button secondary"
                            type="button"
                            onClick={() =>
                                setVisibleCount(
                                    count => count + PAGE_SIZE
                                )
                            }
                        >
                            Xem thêm repository

                            <Icon
                                name="arrow"
                                size={16}
                            />
                        </button>

                    )}

                    {visibleCount > PAGE_SIZE && (

                        <button
                            className="button secondary"
                            type="button"
                            onClick={() =>
                                setVisibleCount(PAGE_SIZE)
                            }
                        >
                            Thu gọn

                            <Icon
                                name="up"
                                size={16}
                            />
                        </button>

                    )}

                </div>

            )}


            {/* ===== CỬA SỔ CHI TIẾT ===== */}

            <ProjectDialog
                project={selected}
                onClose={() => setSelected(null)}
            />

        </section>
    );
}
