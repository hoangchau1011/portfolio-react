
function normalize(value) {
    return String(value ?? '')
        .toLocaleLowerCase('vi')
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .replace(/đ/g, 'd')
        .trim();
}

export function filterProjects(
    projects,
    category = 'all',
    query = '',
    sort = 'default'
) {
    const terms = normalize(query)
        .split(/\s+/)
        .filter(Boolean);

    const filtered = projects.filter(project => {
        const matchesCategory =
            category === 'all' ||
            project.category === category;

        const searchableText = normalize([
            project.name,
            project.description,
            project.category,
            ...(project.tags ?? [])
        ].join(' '));

        const matchesQuery = terms.every(
            term => searchableText.includes(term)
        );

        return matchesCategory && matchesQuery;
    });

    switch (sort) {
        case 'az':
            return filtered.sort((a, b) =>
                a.name.localeCompare(b.name, 'vi')
            );

        case 'za':
            return filtered.sort((a, b) =>
                b.name.localeCompare(a.name, 'vi')
            );

        case 'category':
            return filtered.sort((a, b) =>
                a.category.localeCompare(b.category, 'vi') ||
                a.name.localeCompare(b.name, 'vi')
            );

        default:
            return filtered;
    }
}
