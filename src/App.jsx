
import { useState } from 'react';
import useScrollReveal from './hooks/useScrollReveal';
import Header from './components/Header';
import Hero from './components/Hero';
import SectionHeading from './components/SectionHeading';
import TagFilter from './components/TagFilter';
import ProjectList from './components/ProjectList';
import RepoSection from './components/RepoSection';
import Contact from './components/Contact';
import Icon from './components/Icon';
import Skills from './components/Skills';
import useSpotlight from './hooks/useSpotlight';
import { projects } from './data/projects';
import { skills } from './data/profile';
import { filterProjects } from './data/filterProjects';
import AnimatedBackground from './components/AnimatedBackground';
const categories = [
  ...new Set(
    projects.map(project => project.category)
  )
];

export default function App() {
  useScrollReveal();
  useSpotlight();
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('default');
  const filtered = filterProjects(
    projects,
    category,
    query,
    sort
  );

  function reset() {
    setCategory('all');
    setQuery('');
    setSort('default');
  }

  return (
    <>
      <AnimatedBackground />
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

            <div className="project-controls">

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

              <select
                className="project-sort"
                aria-label="Sắp xếp dự án"
                value={sort}
                onChange={e => setSort(e.target.value)}
              >
                <option value="default">
                  Mặc định
                </option>

                <option value="az">
                  Tên A–Z
                </option>

                <option value="za">
                  Tên Z–A
                </option>

                <option value="category">
                  Theo lĩnh vực
                </option>
              </select>

            </div>

          </div>


          <div className="project-result-bar">

            <p
              className="result-count"
              aria-live="polite"
            >
              Hiển thị {filtered.length}/
              {projects.length} dự án
            </p>

            {(category !== 'all' ||
              query ||
              sort !== 'default') && (

                <button
                  className="project-reset"
                  type="button"
                  onClick={reset}
                >
                  <Icon name="refresh" size={15} />
                  Đặt lại bộ lọc
                </button>

              )}

          </div>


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