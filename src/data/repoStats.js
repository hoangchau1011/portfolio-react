
const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;

export function getRepoStats(repos = [], now = Date.now()) {
    const languages = new Map();

    let newProjects = 0;
    let recentlyUpdated = 0;
    let languageTotal = 0;

    const cutoff = now - THIRTY_DAYS;

    function isRecent(value) {
        const time = Date.parse(value ?? '');

        return Number.isFinite(time) &&
            time >= cutoff &&
            time <= now;
    }

    repos.forEach(repo => {

        // Repository mới trong 30 ngày

        if (isRecent(repo.created_at)) {
            newProjects++;
        }

        // Repository cập nhật trong 30 ngày

        if (isRecent(repo.updated_at)) {
            recentlyUpdated++;
        }

        // Thống kê ngôn ngữ

        if (repo.language) {
            languages.set(
                repo.language,
                (languages.get(repo.language) ?? 0) + 1
            );

            languageTotal++;
        }
    });

    const languageStats = [...languages.entries()]
        .map(([name, count]) => ({
            name,
            count,
            percentage: count / languageTotal * 100
        }))
        .sort((a, b) =>
            b.count - a.count ||
            a.name.localeCompare(b.name)
        );

    return {
        totalRepos: repos.length,
        totalLanguages: languages.size,
        newProjects,
        recentlyUpdated,
        languages: languageStats
    };
}
