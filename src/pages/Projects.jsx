import ProjectCard from "../components/ProjectCard";
import { projectCategories, projects } from "../data/projects";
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
    </div>
  );
}
