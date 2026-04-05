import { motion } from 'framer-motion';
import SEO from '../components/SEO';

export default function Terms() {
  return (
    <>
      <SEO 
        title="Terms of Service | Lily Cafe" 
        description="Terms of Service for Lily Cafe. Read our terms and conditions for using our website and services."
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="prose prose-lg dark:prose-invert max-w-none"
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8">Terms of Service</h1>
          
          <p className="text-foreground/80 mb-8">Last updated: April 5, 2026</p>

          <section className="mb-12">
            <h2 className="text-2xl font-serif font-bold mb-4">1. Agreement to Terms</h2>
            <p className="text-foreground/80">
              By accessing or using our website and services, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access our services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-serif font-bold mb-4">2. Reservations and Cancellations</h2>
            <p className="text-foreground/80 mb-4">
              When making a reservation at Lily Cafe:
            </p>
            <ul className="list-disc pl-6 text-foreground/80 space-y-2">
              <li>You agree to provide accurate and complete information.</li>
              <li>We reserve the right to cancel or modify reservations at our discretion.</li>
              <li>Please notify us at least 24 hours in advance if you need to cancel or change your reservation.</li>
              <li>Late arrivals (more than 15 minutes) may result in the forfeiture of your reservation.</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-serif font-bold mb-4">3. User Conduct</h2>
            <p className="text-foreground/80 mb-4">
              You agree not to use our website or services to:
            </p>
            <ul className="list-disc pl-6 text-foreground/80 space-y-2">
              <li>Violate any local, state, national, or international law.</li>
              <li>Harass, abuse, or harm another person.</li>
              <li>Interfere with or disrupt the operation of our services.</li>
              <li>Attempt to gain unauthorized access to our systems or user accounts.</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-serif font-bold mb-4">4. Intellectual Property</h2>
            <p className="text-foreground/80">
              The content, features, and functionality of our website, including but not limited to text, graphics, logos, and images, are owned by Lily Cafe and are protected by copyright, trademark, and other intellectual property laws.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-serif font-bold mb-4">5. Limitation of Liability</h2>
            <p className="text-foreground/80">
              In no event shall Lily Cafe, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-serif font-bold mb-4">6. Changes to Terms</h2>
            <p className="text-foreground/80">
              We reserve the right to modify or replace these Terms at any time. We will provide notice of any material changes by posting the new Terms on this site.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-serif font-bold mb-4">7. Contact Us</h2>
            <p className="text-foreground/80">
              If you have any questions about these Terms, please contact us at:
              <br />
              Email: legal@lilycafe.com
              <br />
              Phone: (555) 123-4567
            </p>
          </section>
        </motion.div>
      </div>
    </>
  );
}
