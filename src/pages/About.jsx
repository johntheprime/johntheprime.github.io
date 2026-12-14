const skills = [
  { emoji: '🐍', text: 'Python' },
  { emoji: '💻', text: 'Full-stack: React, Django, FastAPI, MySQL' },
  { emoji: '🐳', text: 'Docker for deployment' },
  { emoji: '🤖', text: 'LLMs: LangChain, RAG, agentic frameworks' },
];

export default function About() {
  return (
    <section className="about-page">
      <h2>About Me</h2>
      <div className="skill-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.text}>
            <span className="skill-card__emoji" aria-hidden="true">{skill.emoji}</span>
            <span>{skill.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
