import ProjectCard from "../components/ProjectCard";
import StarredCard from "../components/StarredCard";
import { projectCategories, projects } from "../data/projects";
import starred from "../data/starred";
import { localizeProject } from "../i18n";
import { useLocale } from "../i18n/locale-context";

export default function Projects() {
  const { content } = useLocale();
  const copy = content.projectsPage;

  return (
    <div className="container projects-page">
      <header className="page-intro">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p>{copy.lede}</p>
      </header>

      {projectCategories.map((category) => {
        const categoryProjects = projects.filter(
          (project) => project.category === category,
        );

        if (categoryProjects.length === 0) return null;

        return (
          <section className="category-section" key={category}>
            <h2>{content.ui.categories[category]}</h2>
            <div className="project-grid">
              {categoryProjects.map((project) => (
                <ProjectCard
                  project={localizeProject(project, content)}
                  key={project.slug}
                />
              ))}
            </div>
          </section>
        );
      })}

      {starred.length > 0 && (
        <section className="starred-section">
          <div className="section-head">
            <div>
              <p className="eyebrow">{copy.starredEyebrow}</p>
              <h2>{copy.starredTitle}</h2>
              <p>{copy.starredLede}</p>
            </div>
            <a
              className="button button--ghost section-head__action"
              href="https://github.com/johntheprime?tab=stars"
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.starredBrowse}
            </a>
          </div>

          <div className="starred-grid">
            {starred.map((repo) => (
              <StarredCard repo={repo} key={repo.id} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
