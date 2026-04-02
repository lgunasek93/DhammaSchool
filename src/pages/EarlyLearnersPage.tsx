import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, UserPlus, Heart, Smile, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';

const EarlyLearnersPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-surface-container-lowest font-body">
      {/* Decorative Background */}
      <div className="absolute inset-0 z-0 h-[60vh] overflow-hidden pointer-events-none">
        <img
          alt="Peaceful Nature"
          className="w-full h-full object-cover opacity-20 filter grayscale-50"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGQ0IfhIa7c9XbGRmjWM2wrJTP72Pohu3vbYpiq5ZXB0ONq0SlSRh5uUdfho1CsRBXNQcc6JvtpG456lA1-Ps_nzK5EOXNo0fAkP9wwujhjVTDzHWMh1azSbj63qrEsD-2WZeyC64O54qt15wCuaDc-7381gAms3Rb5FkSLEiCNDvO9Yu3iAZEuK9bZSYy2TdlH3gUT9ZShzP__EbHcclU-XvRG5nY2sHoDn3S6DnEgx47DGnwKOiCszqp_XTnTOCePvvHAAF4d5k"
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
        <header className="text-center mt-12 mb-20 space-y-6">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center mx-auto shadow-lg">
            <Sun className="w-10 h-10" />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-headline text-5xl md:text-6xl text-primary leading-tight">
            The Friendly Path
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-xl text-on-surface-variant font-medium tracking-wide border-b-2 border-secondary-container inline-block pb-2">
            Ages 5-8 • Early Learners
          </motion.p>
        </header>

        <section className="space-y-12 text-lg leading-relaxed text-on-surface">
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-outline-variant/20">
            <h2 className="font-headline text-3xl text-on-surface mb-6 flex items-center gap-4">
              <Smile className="text-tertiary w-8 h-8" /> What is Buddhism?
            </h2>
            <p className="mb-6">
              A long time ago, a very wise prince named <strong>Siddhartha</strong> discovered a secret to being truly happy. He became known as the Buddha, which means "The Awake One." He didn't have magic powers; instead, he figured out that happiness comes from being kind to others and keeping our minds calm!
            </p>
            <p>
              For you, practicing Buddhism just means learning how to be the best friend you can be—to your family, to animals, to the earth, and to yourself.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface-container-low p-8 rounded-3xl">
              <h3 className="font-headline text-2xl text-on-surface mb-4 flex items-center gap-3">
                <Heart className="text-error w-6 h-6 fill-current opacity-80" /> Metta (Loving-Kindness)
              </h3>
              <p className="text-on-surface-variant">
                We learn how to send warm, happy thoughts from our hearts to every living thing. It's like giving the whole world a giant invisible hug!
              </p>
            </div>
            <div className="bg-secondary-container/30 p-8 rounded-3xl border border-secondary-container">
              <h3 className="font-headline text-2xl text-on-secondary-container mb-4 flex items-center gap-3">
                🌱 Mindfulness
              </h3>
              <p className="text-on-surface-variant">
                Sometimes we all get upset or super excited. We practice stopping, taking a very deep breath in like smelling a flower, and blowing it out slowly to feel peaceful again.
              </p>
            </div>
          </div>

          <div className="mt-16 text-center pt-8">
            <h2 className="font-headline text-3xl text-on-surface mb-6">Ready to Start Your Journey?</h2>
            <Link 
              to="/auth" 
              className="inline-flex items-center gap-3 bg-primary text-on-primary px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-xl"
            >
              <UserPlus className="w-5 h-5" />
              Join the Dhamma School
            </Link>
            <p className="mt-4 text-sm text-on-surface-variant italic">Parents, click here to register your family!</p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default EarlyLearnersPage;
