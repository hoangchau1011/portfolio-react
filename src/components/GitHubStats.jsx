
import Icon from './Icon';
import { getRepoStats } from '../data/repoStats';

const languageColors = {
    JavaScript: '#e5bf65',
    TypeScript: '#719ed7',
    Python: '#a88bd5',
    HTML: '#e9a6ba',
    CSS: '#8cc9ad',
    C: '#8e99ad',
    'C++': '#e48ab0',
    'C#': '#84bd91',
    Java: '#dcaa79',
    'Jupyter Notebook': '#eead75',
    Shell: '#a2c77d'
};

function getLanguageColor(language) {
    return languageColors[language] || '#b6a4d8';
}

export default function GitHubStats({ repos = [] }) {

    const stats = getRepoStats(repos);

    const cards = [
        {
            label: 'Repositories',
            value: stats.totalRepos,
            icon: 'github',
            color: 'purple',
            description: 'Repository đã tải'
        },
        {
            label: 'Languages',
            value: stats.totalLanguages,
            icon: 'code',
            color: 'blue',
            description: 'Ngôn ngữ lập trình chính'
        },
        {
            label: 'New Projects',
            value: stats.newProjects,
            icon: 'layers',
            color: 'green',
            description: 'Tạo trong 30 ngày qua'
        },
        {
            label: 'Recently Updated',
            value: stats.recentlyUpdated,
            icon: 'refresh',
            color: 'pink',
            description: 'Cập nhật trong 30 ngày qua'
        }
    ];

    return (
        <div className="github-dashboard">

            {/* ===== STATISTICS ===== */}

            <div className="github-stats-grid">

                {cards.map(card => (
                    <article
                        key={card.label}
                        className={
                            `github-stat-card stat-${card.color}`
                        }
                    >

                        <div className="github-stat-top">

                            <div className="github-stat-icon">
                                <Icon
                                    name={card.icon}
                                    size={23}
                                />
                            </div>

                            <strong>
                                {card.value.toLocaleString('vi-VN')}
                            </strong>

                        </div>

                        <span className="github-stat-label">
                            {card.label}
                        </span>

                        <p className="github-stat-description">
                            {card.description}
                        </p>

                    </article>
                ))}

            </div>

            {/* ===== LANGUAGE CHART ===== */}

            {stats.languages.length > 0 && (

                <div className="github-language-panel">

                    <h3>Ngôn ngữ lập trình</h3>

                    <p className="github-language-description">
                        Phân bố theo ngôn ngữ chính của repository
                    </p>

                    <div
                        className="github-language-bar"
                        aria-hidden="true"
                    >

                        {stats.languages.map(language => (
                            <div
                                key={language.name}
                                style={{
                                    width: `${language.percentage}%`,
                                    backgroundColor:
                                        getLanguageColor(language.name)
                                }}
                            />
                        ))}

                    </div>

                    <div className="github-language-list">

                        {stats.languages.map(language => (

                            <div
                                className="github-language-item"
                                key={language.name}
                            >

                                <span
                                    className="language-dot"
                                    style={{
                                        backgroundColor:
                                            getLanguageColor(language.name)
                                    }}
                                />

                                <span className="language-name">
                                    {language.name}
                                </span>

                                <span className="language-percent">
                                    {language.percentage.toFixed(1)}%
                                </span>

                            </div>

                        ))}

                    </div>

                </div>

            )}

            <p className="github-stats-note">
                Thống kê từ {stats.totalRepos} repository
                đã tải.
            </p>

        </div>
    );
}
