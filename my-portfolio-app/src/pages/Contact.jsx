import ContactForm from '../components/sections/ContactForm';
import { contact } from '../data/contact';
import IconLink from '../components/ui/IconLink';
import Card from '../components/ui/Card';

const Contact = () => {
  return (
    <main id="main-content" className="max-w-4xl mx-auto px-4 py-12">
      <header className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Have a question or want to work together? Feel free to reach out!
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <Card>
          <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                Email
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="text-primary dark:text-primary hover:underline"
              >
                {contact.email}
              </a>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Social Links
              </p>
              <div className="flex space-x-4">
                {contact.social.map((social) => (
                  <IconLink
                    key={social.name}
                    href={social.url}
                    icon={social.icon}
                    label={social.name}
                  />
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-2xl font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li>
              <a
                href={contact.resume}
                download
                className="text-primary dark:text-primary hover:underline"
              >
                Download Resume
              </a>
            </li>
            <li>
              <a
                href={contact.social.find((s) => s.name === 'GitHub')?.url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary dark:text-primary hover:underline"
              >
                View GitHub Profile
              </a>
            </li>
          </ul>
        </Card>
      </div>

      <ContactForm />
    </main>
  );
};

export default Contact;

