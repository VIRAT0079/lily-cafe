import { motion } from 'framer-motion';
import SEO from '../components/SEO';

export default function Privacy() {
  return (
    <>
      <SEO 
        title="Privacy Policy | Lily Cafe" 
        description="Privacy Policy for Lily Cafe. Learn how we collect, use, and protect your personal information."
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="prose prose-lg dark:prose-invert max-w-none"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8">Privacy Policy</h1>
          
          <p className="text-foreground/80 mb-8">Last updated: April 5, 2026</p>

          <section className="mb-12">
            <h2 className="text-2xl font-serif font-bold mb-4">1. Information We Collect</h2>
            <p className="text-foreground/80 mb-4">
              We collect information that you provide directly to us when using our services, such as when you:
            </p>
            <ul className="list-disc pl-6 text-foreground/80 mb-4 space-y-2">
              <li>Make a reservation</li>
              <li>Sign up for our newsletter</li>
              <li>Contact us through our website</li>
              <li>Participate in surveys or promotions</li>
            </ul>
            <p className="text-foreground/80">
              This information may include your name, email address, phone number, and any other details you choose to provide.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-serif font-bold mb-4">2. How We Use Your Information</h2>
            <p className="text-foreground/80 mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 text-foreground/80 space-y-2">
              <li>Process and manage your reservations</li>
              <li>Respond to your comments, questions, and requests</li>
              <li>Send you technical notices, updates, and support messages</li>
              <li>Communicate with you about products, services, offers, and events</li>
              <li>Monitor and analyze trends, usage, and activities in connection with our services</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-serif font-bold mb-4">3. Information Sharing</h2>
            <p className="text-foreground/80">
              We do not share your personal information with third parties except as described in this privacy policy. We may share your information with vendors, consultants, and other service providers who need access to such information to carry out work on our behalf.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-serif font-bold mb-4">4. Data Security</h2>
            <p className="text-foreground/80">
              We take reasonable measures to help protect your personal information from loss, theft, misuse, unauthorized access, disclosure, alteration, and destruction.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-serif font-bold mb-4">5. Contact Us</h2>
            <p className="text-foreground/80">
              If you have any questions about this Privacy Policy, please contact us at:
              <br />
              Email: privacy@lilycafe.com
              <br />
              Phone: (555) 123-4567
            </p>
          </section>
        </motion.div>
      </div>
    </>
  );
}
