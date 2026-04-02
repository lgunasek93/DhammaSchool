import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, BookOpen, Users, Coffee } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdultEducationPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-surface-container-lowest font-body">
      <div className="absolute inset-0 z-0 h-[60vh] overflow-hidden pointer-events-none">
        <img
          alt="Peaceful Library"
          className="w-full h-full object-cover opacity-20 filter grayscale-50"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhYDkeZhgvIM2DlxqeV97ntdJFalgrdaDYybfWDLuFKIP6NNVtqhqAF7HRxxJkNqBx2BR3FRfTYu9H4akQo9dv7jplvGtdiQweqcBxF8neMPNxpBHzeoTQClFMGvbfeD0YNcMsMePHcI3sjMzLLOcReIIsVwl8Ix1QTMpytFRc4VryAf2dI2P_-K0S_lDOFQUipcWaTow58HhALv1XyIb0fm4fs3k2pHQelub24Auv4ZVybwHTE2GiHg7y1H9LU1sBNOAS7Cbo9CA"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/80 to-transparent z-0"></div>
      </div>

      <nav className="relative z-10 w-full px-8 py-6 max-w-screen-xl mx-auto flex items-center justify-between">
        <Link to="/" className="inline-flex items-center text-on-surface-variant hover:text-primary transition-colors font-medium bg-white/50 backdrop-blur-md px-4 py-2 rounded-full shadow-sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
      </nav>

      <main className="relative z-10 max-w-4xl mx-auto px-6 pb-24">
        <header className="text-center mt-12 mb-16 space-y-6">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-surface-container-highest text-on-surface rounded-full flex items-center justify-center mx-auto shadow-lg">
            <Users className="w-10 h-10" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-headline text-5xl md:text-6xl text-on-surface leading-tight">
            The Wisdom Portal
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-xl text-on-surface-variant font-medium tracking-wide border-b-2 border-outline inline-block pb-2">
            Continuing Education • Adult Programs
          </motion.p>
        </header>

        <section className="space-y-12 text-lg leading-relaxed text-on-surface">
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-outline-variant/20">
             <h2 className="font-headline text-3xl text-on-surface mb-6 flex items-center gap-4">
              <BookOpen className="w-8 h-8 text-primary" /> Lifelong Learning
            </h2>
            <p className="mb-6">
              The study of Dhamma doesn't end with childhood. The Wisdom Portal is designed specifically for parents, educators, and adult members of our community who wish to deepen their own spiritual practice alongside the younger generation.
            </p>
            <p>
              We dive deeply into the Suttas, explore the complex philosophical underpinnings of the Abhidhamma, and most importantly, discuss how to harmoniously blend these 2,500-year-old teachings with the heavy demands of modern careers and parenting.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="bg-primary-container/20 p-8 rounded-3xl border border-primary-container flex flex-col md:flex-row gap-6 items-center">
              <div className="w-16 h-16 bg-primary-container text-on-primary-container flex items-center justify-center rounded-2xl shrink-0">
                <Coffee className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-headline text-xl text-on-surface font-bold mb-2">Weekly Discussion Groups</h3>
                <p className="text-on-surface-variant text-base">
                  Join our welcoming weekend seminars discussing practical applications of mindfulness in the workplace, mindful parenting, and ethical living in a fast-paced society.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdultEducationPage;
