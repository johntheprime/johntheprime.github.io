import ProjectCard from "../components/ProjectCard";
import { projectCategories, projects } from "../data/projects";

export default function Projects() {
  return (
    <div className="container projects-page">
      <header className="page-intro">
        <p className="eyebrow">Projects</p>
        <h1>Original work, built in the open.</h1>
        <p>
          A curated selection of apps, browser tools, and systems projects I
          created and maintain. Each project has its own source, release notes,
          and documentation on GitHub.
        </p>
      </header>

      {projectCategories.map((category) => {
        const categoryProjects = projects.filter(
          (project) => project.category === category,
        );

        if (categoryProjects.length === 0) return null;

        return (
          <section className="category-section" key={category}>
            <h2>{category}</h2>
            <div className="project-grid">
              {categoryProjects.map((project) => (
                <ProjectCard project={project} key={project.slug} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
