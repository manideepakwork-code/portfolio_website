import { experience } from '../data/experience';
import ExperienceTimeline from '../components/sections/ExperienceTimeline';
import Card from '../components/ui/Card';

const About = () => {
  const currentRole = experience.find((exp) => exp.endDate === 'Present');

  return (
    <main id="main-content" className="max-w-6xl mx-auto px-4 py-12">
      <header className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Me</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          {currentRole && (
            <>
              I'm a <strong>{currentRole.title}</strong> at{' '}
              <strong>{currentRole.company}</strong>, building responsive,
              production-grade frontend applications using React and modern
              JavaScript.
            </>
          )}
        </p>
      </header>

      <section className="mb-12">
        <Card>
          <h2 className="text-2xl font-semibold mb-4">Bio</h2>
          <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 space-y-4">
            <p>
              I'm a passionate Frontend Engineer with experience building
              scalable web applications. Currently working at Evoke Technologies,
              where I focus on creating responsive, accessible, and performant
              frontend solutions.
            </p>
            <p>
              Previously, I worked as a Senior Software Engineer at Capgemini,
              where I contributed to enterprise-level applications, worked on
              low-code/no-code platforms, and mentored junior engineers. I'm a
              strong advocate for TDD, clean code practices, and performance
              optimization.
            </p>
            <p>
              I hold certifications in Meta Frontend Development, Meta React
              Development, and AWS Cloud Practitioner. I'm always eager to learn
              new technologies and contribute to innovative projects.
            </p>
          </div>
        </Card>
      </section>

      <section>
        <h2 className="text-3xl font-bold mb-8">Experience Timeline</h2>
        <ExperienceTimeline />
      </section>
    </main>
  );
};

export default About;

