import { useParams, Link } from 'react-router-dom';
import { projects } from '../../data/projects';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          The project you're looking for doesn't exist.
        </p>
        <Button to="/projects" as={Link}>
          Back to Projects
        </Button>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 py-12">
      <Link
        to="/projects"
        className="text-primary dark:text-primary hover:underline mb-6 inline-block"
      >
        ← Back to Projects
      </Link>

      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
          {project.role}
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech) => (
            <Badge key={tech} variant="default">
              {tech}
            </Badge>
          ))}
        </div>
        {project.impact && (
          <p className="text-lg text-accent dark:text-accent mb-6">
            {project.impact}
          </p>
        )}
      </header>

      <div className="space-y-8">
        <Card>
          <h2 className="text-2xl font-semibold mb-4">Description</h2>
          <p className="text-gray-700 dark:text-gray-300">{project.description}</p>
        </Card>

        <Card>
          <h2 className="text-2xl font-semibold mb-4">Technologies</h2>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <Badge key={tech} variant="secondary">
                {tech}
              </Badge>
            ))}
          </div>
        </Card>

        {project.impact && (
          <Card>
            <h2 className="text-2xl font-semibold mb-4">Impact</h2>
            <p className="text-gray-700 dark:text-gray-300">{project.impact}</p>
          </Card>
        )}

        <div className="flex gap-4">
          {project.github !== '#' && (
            <Button href={project.github} variant="primary" target="_blank" rel="noopener noreferrer">
              View on GitHub
            </Button>
          )}
          {project.demo !== '#' && (
            <Button href={project.demo} variant="outline" target="_blank" rel="noopener noreferrer">
              Live Demo
            </Button>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectDetail;

