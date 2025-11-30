import CertificationsGrid from '../components/sections/CertificationsGrid';

const Certifications = () => {
  return (
    <main id="main-content" className="max-w-7xl mx-auto px-4 py-12">
      <header className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Certifications</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Professional certifications and credentials I've earned throughout my
          career.
        </p>
      </header>

      <CertificationsGrid />
    </main>
  );
};

export default Certifications;

