import ExperienceTimeline from '../components/sections/ExperienceTimeline';

const Experience = () => {
  return (
    <main id="main-content" className="max-w-6xl mx-auto px-4 py-12">
      <header className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Experience</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          My professional journey, including roles, responsibilities, and key
          achievements.
        </p>
      </header>

      <ExperienceTimeline />
    </main>
  );
};

export default Experience;

