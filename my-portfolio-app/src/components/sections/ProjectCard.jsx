import { Link } from 'react-router-dom';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

const ProjectCard = ({ project }) => {
  return (
    <Card hover className="h-full flex flex-col">
      <div className="flex-1">
        <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
          {project.role}
        </p>
        <p className="text-gray-700 dark:text-gray-300 mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="default" size="sm">
              {tech}
            </Badge>
          ))}
          {project.tech.length > 4 && (
            <Badge variant="secondary" size="sm">
              +{project.tech.length - 4} more
            </Badge>
          )}
        </div>
        {project.impact && (
          <p className="text-sm text-accent dark:text-accent mb-4">
            {project.impact}
          </p>
        )}
      </div>
      <div className="flex gap-2 mt-auto">
        <Link
          to={`/projects/${project.id}`}
          className="text-primary dark:text-primary hover:underline text-sm font-medium"
        >
          View Details →
        </Link>
        {project.github !== '#' && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary dark:text-primary hover:underline text-sm font-medium ml-auto"
          >
            GitHub
          </a>
        )}
      </div>
    </Card>
  );
};

export default ProjectCard;

