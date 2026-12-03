
import { useState } from 'react';
import { skills } from '../data/profile';
import Icon from './Icon';
import SectionHeading from './SectionHeading';
import TagFilter from './TagFilter';

const allTags = [
    ...new Set(
        skills.flatMap(skill => skill.tags)
    )
];

export default function Skills() {
    const [activeTag, setActiveTag] = useState('all');

    const filteredSkills = skills.filter(skill =>
        activeTag === 'all' ||
        skill.tags.includes(activeTag)
    );

    return (
        <section
            id="skills"
            className="section"
            aria-labelledby="skills-heading"
        >
            <SectionHeading
                number="02"
                id="skills-heading"
                label="NĂNG LỰC"
                title="Kỹ năng & công nghệ"
                description="Những lĩnh vực và công cụ mình đã tiếp cận trong các dự án."
            />

            <div className="skills-toolbar">
                <TagFilter
                    tags={allTags}
                    activeTag={activeTag}
                    onChange={setActiveTag}
                />
            </div>

            <p
                className="result-count"
                aria-live="polite"
            >
                Hiển thị {filteredSkills.length}/
                {skills.length} nhóm kỹ năng
            </p>

            <div className="skills-grid">

                {filteredSkills.map(skill => (
                    <article
                        className={`skill-card skill-${skill.icon}`}
                        key={skill.name}
                    >
                        <div className="skill-icon">
                            <Icon
                                name={skill.icon}
                                size={25}
                            />
                        </div>

                        <h3>{skill.name}</h3>

                        <p>{skill.description}</p>

                        <ul className="tags">
                            {skill.tags.map(tag => (
                                <li
                                    key={tag}
                                    className={
                                        activeTag === tag
                                            ? 'selected-tag'
                                            : ''
                                    }
                                >
                                    {tag}
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}

            </div>
        </section>
    );
}
