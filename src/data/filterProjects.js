
function normalize(value) {
    return value
        .toLocaleLowerCase('vi')
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .replace(/đ/g, 'd')
        .trim();
}

export function filterProjects(
    projects,
    category = 'all',
    query = ''
) {
    const term = normalize(query);

    return projects.filter(project => {
        const matchesCategory =
            category === 'all' ||
            project.category === category;

        const searchableText = [
            project.name,
            project.description,
            project.category,
            ...project.tags
        ].join(' ');

        return (
            matchesCategory &&
            normalize(searchableText).includes(term)
        );
    });
}
