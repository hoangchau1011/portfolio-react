
import { useState } from 'react';

import Header from './components/Header';
import Hero from './components/Hero';
import SectionHeading from './components/SectionHeading';
import TagFilter from './components/TagFilter';
import ProjectList from './components/ProjectList';
import RepoSection from './components/RepoSection';
import Contact from './components/Contact';
import Icon from './components/Icon';
import Skills from './components/Skills';

import { projects } from './data/projects';
import { skills } from './data/profile';
import { filterProjects } from './data/filterProjects';

const categories = [
  ...new Set(
    projects.map(project => project.category)
  )
];

export default function App() {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = filterProjects(
    projects,
    category,
    query
  );

  function reset() {
    setCategory('all');
    setQuery('');
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Bỏ qua điều hướng
      </a>

      <Header />

      <main id="main" className="container">

        <Hero
          projectCount={projects.length}
          skillCount={skills.length}
        />

        <section
          id="projects"
          className="section"
          aria-labelledby="projects-heading"
        >
          <SectionHeading
            number="01"
            id="projects-heading"
            label="CÔNG VIỆC CỦA MÌNH"
            title="Dự án nổi bật"
            description="Từ ý tưởng đến thực hành — các dự án học tập và công nghệ."
          />

          <div className="project-toolbar">

            <TagFilter
              tags={categories}
              activeTag={category}
              onChange={setCategory}
            />

            <label className="search-box">

              <Icon name="search" size={18} />

              <input
                type="search"
                aria-label="Tìm dự án"
                placeholder="Tìm dự án..."
                value={query}
                onChange={e =>
                  setQuery(e.target.value)
                }
              />

            </label>

          </div>

          <p
            className="result-count"
            aria-live="polite"
          >
            Hiển thị {filtered.length}/
            {projects.length} dự án
          </p>

          <ProjectList
            projects={filtered}
            onReset={reset}
          />

        </section>

        <Skills />

        <RepoSection />

        <Contact />

      </main>

      <footer className="site-footer">

        <div className="container footer-inner">

          <span>
            © {new Date().getFullYear()}
            {' '}Nguyễn Hoàng Châu
          </span>

          <span>
            React · Vite · Tailwind CSS
          </span>

          <a
            className="text-button"
            href="#about"
          >
            Về đầu trang
            <Icon name="up" size={16} />
          </a>

        </div>

      </footer>
    </>
  );
}
