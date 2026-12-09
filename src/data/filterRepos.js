
function normalize(value) {
    return String(value ?? '')
        .toLocaleLowerCase('vi')
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .replace(/đ/g, 'd')
        .trim();
}

// ===== LANGUAGE LIST =====

export function getRepoLanguages(repos = []) {
    return [
        ...new Set(
            repos
                .map(repo => repo.language)
                .filter(Boolean)
        )
    ].sort((a, b) => a.localeCompare(b));
}

// ===== DATE HELPERS =====

function compareDates(a, b, field, descending = true) {
    const timeA = Date.parse(a[field] ?? '');
    const timeB = Date.parse(b[field] ?? '');

    if (!Number.isFinite(timeA)) {
        return Number.isFinite(timeB) ? 1 : 0;
    }

    if (!Number.isFinite(timeB)) {
        return -1;
    }

    return descending
        ? timeB - timeA
        : timeA - timeB;
}

export function formatRepoDate(value) {
    if (!value) {
        return 'Chưa xác định';
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return 'Chưa xác định';
    }

    return date.toLocaleDateString('vi-VN');
}

// ===== SEARCH, FILTER AND SORT =====

export function filterRepos(
    repos = [],
    query = '',
    language = 'all',
    sort = 'updated'
) {
    const terms = normalize(query)
        .split(/\s+/)
        .filter(Boolean);

    const filtered = repos.filter(repo => {

        const searchableText = normalize([
            repo.name,
            repo.description,
            repo.language,
            ...(repo.topics ?? [])
        ].join(' '));

        const matchesQuery = terms.every(term =>
            searchableText.includes(term)
        );

        const matchesLanguage =
            language === 'all' ||
            (language === 'unknown'
                ? !repo.language
                : repo.language === language);

        return matchesQuery && matchesLanguage;
    });

    switch (sort) {

        case 'newest':
            return filtered.sort((a, b) =>
                compareDates(a, b, 'created_at')
            );

        case 'oldest':
            return filtered.sort((a, b) =>
                compareDates(a, b, 'created_at', false)
            );

        case 'az':
            return filtered.sort((a, b) =>
                a.name.localeCompare(b.name)
            );

        case 'za':
            return filtered.sort((a, b) =>
                b.name.localeCompare(a.name)
            );

        case 'updated':
        default:
            return filtered.sort((a, b) =>
                compareDates(a, b, 'updated_at')
            );
    }
}
