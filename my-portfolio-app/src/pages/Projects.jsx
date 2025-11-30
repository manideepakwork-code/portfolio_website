import ProjectsGrid from '../components/sections/ProjectsGrid';
import AnimatedPageHeader from '../components/ui/AnimatedPageHeader';

const Projects = () => {
  return (
    <main id="main-content" className="max-w-7xl mx-auto px-4 py-12">
      <AnimatedPageHeader
        title="Projects"
        description="A collection of projects I've worked on, showcasing my skills in frontend development, full-stack integration, and problem-solving."
      />

      <ProjectsGrid />
    </main>
  );
};

export default Projects;

