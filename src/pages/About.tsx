import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

export default function About() {
  const [team, setTeam] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/team')
    .then(res => res.json())
    .then(data => {
      setTeam(data);
    })
    .catch(err => console.error(err));
  }, []);

  const milestones = [
    { year: '2020', title: 'The Idea', description: 'Lily started as a small pop-up cart at local farmers markets.' },
    { year: '2022', title: 'First Location', description: 'Opened our flagship store in the heart of the city.' },
    { year: '2024', title: 'Community Hub', description: 'Expanded to include a dedicated event space for local artists.' },
  ];

  return (
    <div className="min-h-screen bg-background pt-12 pb-24">
      <SEO title="About Us" description="Learn about the story behind Lily Cafe, our team, and our mission to bring you the best coffee experience." />
      {/* Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl font-serif font-bold text-foreground mb-6">Our Story</h1>
            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              Lily Cafe was born from a simple belief: coffee is more than just a drink; it's an experience, a moment of pause in a busy world.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              We source our beans ethically, bake our pastries fresh daily, and design our spaces to be your second home. Whether you're here to work, catch up with friends, or simply enjoy a quiet moment, Lily is here for you.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl"
          >
            <img
              src="https://picsum.photos/seed/aboutstory/800/1000"
              alt="Pouring coffee"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      {/* Milestones */}
      <section className="bg-surface py-24 mb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Our Journey</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-primary/20 -translate-y-1/2 z-0" />
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative z-10 bg-background p-8 rounded-2xl shadow-sm border border-primary/10 text-center"
              >
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-lg">
                  {milestone.year}
                </div>
                <h3 className="text-xl font-serif font-bold mb-3">{milestone.title}</h3>
                <p className="text-foreground/70">{milestone.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Meet the Team</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            The passionate people behind your daily cup.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.id || member.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden shadow-md">
                <img
                  src={member.image_url || `https://picsum.photos/seed/team${member.id}/400/400`}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <h3 className="text-xl font-serif font-bold mb-1">{member.name}</h3>
              <p className="text-primary font-medium">{member.role}</p>
              {member.bio && <p className="text-sm text-foreground/70 mt-2">{member.bio}</p>}
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
