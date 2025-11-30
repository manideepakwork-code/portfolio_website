import SkillsGrid from '../components/sections/SkillsGrid';

const Skills = () => {
  return (
    <main id="main-content" className="max-w-7xl mx-auto px-4 py-12">
      <header className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Skills</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Technologies, tools, and practices I work with to build modern web
          applications.
        </p>
      </header>

      <SkillsGrid />
    </main>
  );
};

export default Skills;

