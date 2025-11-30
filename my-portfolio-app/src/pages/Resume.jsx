import { contact } from '../data/contact';
import Button from '../components/ui/Button';

const Resume = () => {
  return (
    <main id="main-content" className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Resume</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
          Download my resume to learn more about my experience, skills, and
          achievements.
        </p>
        <Button
          href={contact.resume}
          variant="primary"
          size="lg"
          download
        >
          Download Resume (PDF)
        </Button>
      </div>

      <div className="mt-12">
        <iframe
          src={contact.resume}
          className="w-full h-screen border border-gray-200 dark:border-gray-700 rounded-lg"
          title="Resume Preview"
        />
      </div>
    </main>
  );
};

export default Resume;

