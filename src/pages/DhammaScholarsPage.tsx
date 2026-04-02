import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, UserPlus, Compass, Brain, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const DhammaScholarsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-surface-container-lowest font-body">
      <div className="absolute inset-0 z-0 h-[60vh] overflow-hidden pointer-events-none">
        <img
          alt="Peaceful Nature"
          className="w-full h-full object-cover opacity-20 filter grayscale-50"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBU04B7KNjVqCgbkvzifMPWjDe0VPjDV9yPxdtHCOSySO0wnW_rhWdC7B6d5A_02vhGH1t_sbbD1q0jIDpYYsbjYF8HEuW7WwYNHndXXgAnuzx6Js3v5VHLi2_eAya1ha_dCJqCGZioK0EZ-0JbA6HXa9UXc9tZRZ1TlBCWezJTEnczjVdFY-yEEJx_Bs4jstIlJG1vpjvOQVRFMAZAwaFC-VWGnplj5Z4nzleNTlI7u8SCT8MmFfUQtREn2O0XeIqJicQUqBySNsM"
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
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-tertiary-container text-on-tertiary-container rounded-full flex items-center justify-center mx-auto shadow-lg">
            <Compass className="w-10 h-10" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-headline text-5xl md:text-6xl text-on-surface leading-tight">
            Dhamma Scholars
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-xl text-on-surface-variant font-medium tracking-wide border-b-2 border-tertiary inline-block pb-2">
            Ages 13-18 • Practical Philosophy
          </motion.p>
        </header>

        <section className="space-y-12 text-lg leading-relaxed text-on-surface">
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-outline-variant/20">
             <h2 className="font-headline text-3xl text-tertiary mb-6 flex items-center gap-4">
              <Brain className="w-8 h-8" /> Training the Teenage Mind
            </h2>
            <p className="mb-6">
              Being a teenager today is incredibly complex. Between exams, social media, and figuring out your future, it's easy to feel stressed or overwhelmed. Buddhism at this level isn't about blind faith; it's a <strong>blueprint for mental resilience.</strong>
            </p>
            <p className="mb-6">
              The core of the Buddha's advanced teaching is the <strong>Four Noble Truths</strong>, which logically breaks down exactly *why* we feel dissatisfied (stress exists, and it's usually caused by our attachments and cravings), and *how* to fix it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface-container-low p-8 rounded-3xl">
              <h3 className="font-headline text-2xl text-on-surface mb-4 flex items-center gap-3">
                <Activity className="text-primary w-6 h-6" /> The Eightfold Path
              </h3>
              <p className="text-on-surface-variant text-base">
                Think of this as a lifestyle optimization framework. It covers everything from having the right intentions and speaking truthfully, to finding a meaningful livelihood and maintaining focus. It's practical advice for modern living.
              </p>
            </div>
            <div className="bg-tertiary-container/20 p-8 rounded-3xl border border-tertiary-container/40">
              <h3 className="font-headline text-2xl text-tertiary mb-4 flex items-center gap-3">
                🧘 Advanced Meditation
              </h3>
              <p className="text-on-surface-variant text-base">
                We go past simple breathing and learn Vipassana (insight meditation). You'll learn to actively observe your thoughts like clouds passing in the sky, preventing negative emotions from hijacking your day.
              </p>
            </div>
          </div>

          <div className="mt-16 text-center pt-8">
            <h2 className="font-headline text-3xl text-on-surface mb-6">Ready to Master Your Mind?</h2>
            <Link 
              to="/auth" 
              className="inline-flex items-center gap-3 bg-tertiary text-on-tertiary px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-xl"
            >
              <UserPlus className="w-5 h-5" />
              Join the Scholar Program
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DhammaScholarsPage;
