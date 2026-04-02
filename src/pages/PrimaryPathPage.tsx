import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, UserPlus, BookOpen, Search, Feather } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrimaryPathPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-surface-container-lowest font-body">
      <div className="absolute inset-0 z-0 h-[60vh] overflow-hidden pointer-events-none">
        <img
          alt="Peaceful Nature"
          className="w-full h-full object-cover opacity-20 filter grayscale-50"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_hcvEAtVJgCmTiBcNEQQfHLErVe3OZ3HGBlQatr9l5cxcz3VT96BoCsfpyb8IzNokpsTDN5jJFaxsQkOgkD1bvBhgkgJO75bxWZ2f6l-c2k4rDesEMrAuKTYPu-YQEe_Rfim7hvUtXFOkU2MQoyaZPHdOCO67TcQM-aT5ng7tc1teo7AKml4IZphs5i4QRAeSzufNiEVRWZ3exnZmdL3fEIL7QQB1yhdIpYQRFK2ccwBUKjupBJnxu6s1kSO9QEjVJZsiTtbhEQ8"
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
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-secondary-container text-on-secondary-container rounded-full flex items-center justify-center mx-auto shadow-lg">
            <BookOpen className="w-10 h-10" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-headline text-5xl md:text-6xl text-on-surface leading-tight">
            The Primary Path
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-xl text-on-surface-variant font-medium tracking-wide border-b-2 border-primary inline-block pb-2">
            Ages 9-12 • Growing Wisdom
          </motion.p>
        </header>

        <section className="space-y-12 text-lg leading-relaxed text-on-surface">
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-outline-variant/20">
             <h2 className="font-headline text-3xl text-primary mb-6 flex items-center gap-4">
              <Search className="w-8 h-8" /> What Did The Buddha Teach?
            </h2>
            <p className="mb-6">
              When Prince Siddhartha grew up and became the Buddha, he traveled around India teaching people about the <strong>Dhamma</strong> (the truth of how the world works). He taught that everything we do has an effect—like tossing a pebble into a pond and watching the ripples. This is called <strong>Karma</strong>.
            </p>
            <p className="mb-6">
              He gave us five important rules, called the <strong>Five Precepts</strong>, to help our "pebbles" make good, peaceful ripples. They involve promising not to hurt anyone, not taking things that aren't ours, and always telling the truth. 
            </p>
          </div>

          <div className="bg-surface-container-low p-8 md:p-12 rounded-3xl relative overflow-hidden">
            <Feather className="absolute -right-10 -bottom-10 w-64 h-64 text-outline/5 rotate-12" />
            <div className="relative z-10">
              <span className="text-sm font-bold uppercase tracking-widest text-primary mb-2 block">Story Time</span>
              <h3 className="font-headline text-4xl text-on-surface mb-6">The Banyan Deer</h3>
              <p className="mb-4 text-on-surface-variant">
                Long ago, the Buddha lived as a magnificent golden deer known as the Banyan Deer King. He watched over a herd in the King of Benares' forest. Every day, the human king would hunt the deer for food, terrifying the herd.
              </p>
              <p className="mb-4 text-on-surface-variant">
                To save his friends from panic, the Banyan Deer King agreed to a system where one deer would volunteer each day. One day, the lot fell to a mother deer who was expecting a baby. She went to the Banyan Deer King and begged for a delay so her baby could be born.
              </p>
              <p className="mb-4 text-on-surface-variant">
                The Banyan Deer King, filled with immense compassion, couldn't let another innocent deer take her place. Instead, <strong>he went to the chopping block himself.</strong> 
              </p>
              <p className="text-on-surface-variant font-medium italic border-l-4 border-primary pl-4 py-2 my-6">
                When the human King saw the noble Banyan Deer King offering his own life, his heart melted over the selflessness. The King immediately promised to never hunt the deer—or any animal in the forest—ever again.
              </p>
              <p className="text-on-surface-variant">
                <strong>The Lesson:</strong> True courage comes from compassion. Caring for others deeply can change the hearts of even the toughest people!
              </p>
            </div>
          </div>

          <div className="mt-16 text-center pt-8">
            <h2 className="font-headline text-3xl text-on-surface mb-6">Want to Read More Stories?</h2>
            <Link 
              to="/auth" 
              className="inline-flex items-center gap-3 bg-secondary text-on-secondary px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-xl"
            >
              <UserPlus className="w-5 h-5" />
              Enroll in Dhamma School
            </Link>
            <p className="mt-4 text-sm text-on-surface-variant italic">Ask your parents to help you register!</p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default PrimaryPathPage;
