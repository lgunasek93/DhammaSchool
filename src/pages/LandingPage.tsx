import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronsDown, Leaf, Mail, MapPin, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

const LandingPage: React.FC = () => {
  const location = useLocation();
  const { session, profile } = useContext(AuthContext);

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        // Small delay to let the page render before scrolling
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    }
  }, [location]);

  return (
    <div className="min-h-screen">
      {/* TopNavBar */}
      <nav className="fixed top-0 z-50 w-full transition-all duration-300 bg-background/80 backdrop-blur-xl">
        <div className="flex justify-between items-center w-full px-8 max-w-screen-2xl mx-auto h-20">
          <div className="font-headline text-2xl font-serif text-primary italic tracking-tight flex items-center">
            <img
              alt="AIBMC Dhamma School Logo"
              className="h-12 w-auto object-contain mr-3 inline-block"
              src="https://lh3.googleusercontent.com/aida/ADBb0uhVg66fDwC-27F4YPuBINjTkNRs8aeR48OBZfyczTdiZVvgTgY_CnX0CPNdaZPbyMYtkZ8ChT4GIkmBTkxsJJ4ezuMWMaMw7qq7spTB131RfzkyvQIs3l0L4Xh42b2G6pZXtgZ_4dTqfm1SNwVr6DWow9iqcxCS41f3Ql4sR_Nu3dD94ihC-R_7UGHFr3TQPdL16rM8sCiWRL9sQZSfRwwmWFJDUekpo4NN4NJCBfnmr-lHLsbNPZHXKexHcs5y7Si6DFqnkfrQqw"
            />
            AIBMC Dhamma School
          </div>
          <div className="hidden md:flex items-center gap-8 font-headline tracking-tight text-on-surface">
            <Link to="/" className="text-on-surface-variant font-medium hover:text-primary transition-all duration-300">Home</Link>
            <a href="/#curriculum" className="text-on-surface-variant font-medium hover:text-primary transition-all duration-300">Curriculum</a>
            <Link to="/events" className="text-on-surface-variant font-medium hover:text-primary transition-all duration-300">Events</Link>
          </div>
          <div className="flex items-center gap-4">
            {session ? (
              <Link to={profile?.role === 'teacher' ? '/teacher' : '/parent'} className="bg-primary text-on-primary px-8 py-2.5 rounded-full font-bold hover:scale-105 transition-transform duration-300 shadow-sm">
                Dashboard
              </Link>
            ) : (
              <Link to="/portal" className="bg-primary text-on-primary px-8 py-2.5 rounded-full font-bold hover:scale-105 transition-transform duration-300 shadow-sm">
                Login
              </Link>
            )}
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[870px] flex items-center justify-center overflow-hidden px-6 pt-12">
          <div className="absolute inset-0 z-0">
            <img
              alt="Peaceful Temple"
              className="w-full h-full object-cover opacity-20 filter grayscale-50"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCE1zqa0JDBOrkm-7Dl0_OXzBNl28ClNtefTZCEngnldat-FiPG8QZ8f6u9PA_PG3W5gX9268GvfRKuFT2n_J1rU6Dwdw4qKzjkwebdl9KLKVXE_I0tm9PkxD416JQofW_b_5O3vtT_YuGT6Q5fTukqs0u6aiPGHu5zTHWYEZR3gurRRJShroG-Mcg25THjp5OgxArNcldiLzbR4Z1Sux1gyeo2nZiIu5oYEHgbeHUmYf-NibH4oB9ebUDPsbQ5GlRQRgHrGXj-HU"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 max-w-4xl w-full text-center space-y-12">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-headline text-5xl md:text-7xl lg:text-8xl text-on-surface tracking-tighter leading-tight"
            >
              AIBMC Dhamma School
            </motion.h1>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="hero-saffron-glow p-12 md:p-20 rounded-2xl shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-700 mx-auto max-w-3xl"
            >
              <p className="font-headline italic text-2xl md:text-3xl text-on-primary leading-relaxed">
                "Thousands of candles can be lighted from a single candle, and the life of the candle will not be shortened. Happiness never decreases by being shared."
              </p>
              <div className="mt-8 flex items-center justify-center gap-3 text-on-primary/80">
                <div className="h-px w-8 bg-on-primary/40"></div>
                <span className="font-label uppercase tracking-widest text-sm font-bold">Message of the Day</span>
                <div className="h-px w-8 bg-on-primary/40"></div>
              </div>
            </motion.div>
            <div className="flex justify-center pt-8">
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                <ChevronsDown className="text-primary w-10 h-10" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Upcoming Events / Poya Calendar */}
        <section className="py-32 px-8 bg-surface-container-low">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5 space-y-8">
              <span className="font-label text-primary font-bold tracking-widest uppercase">Sacred Cycles</span>
              <h2 className="font-headline text-5xl text-on-surface leading-tight">Upcoming Poya Observances</h2>
              <p className="font-body text-on-surface-variant text-lg leading-relaxed">
                The full moon day, or Poya, is a time for reflection, meditation, and community at the Dhamma School. Join us for special sessions as the lunar calendar unfolds.
              </p>
              <Link to="/events" className="inline-flex items-center gap-3 text-primary font-bold hover:gap-5 transition-all group w-fit">
                View Full Calendar 
                <ArrowRight className="transition-transform group-hover:translate-x-2" />
              </Link>
            </div>
            <div className="lg:col-span-7 bg-surface-container-lowest p-8 md:p-12 rounded-2xl shadow-sm border border-outline-variant/10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { day: '24', month: 'May', title: 'Vesak Full Moon Poya', desc: 'Commemorating the Birth, Enlightenment, and Passing of the Buddha.' },
                  { day: '22', month: 'Jun', title: 'Poson Full Moon Poya', desc: 'Celebrating the arrival of Buddhism in Sri Lanka by Arahat Mahinda.' },
                  { day: '21', month: 'Jul', title: 'Esala Full Moon Poya', desc: 'Marking the first sermon of the Buddha, the Dhammacakkappavattana Sutta.' },
                  { day: '19', month: 'Aug', title: 'Nikini Full Moon Poya', desc: 'Observing the first Sangha council and the retreat of the monks.' },
                ].map((event, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="p-6 rounded-xl bg-surface-container hover:bg-primary-fixed transition-colors duration-300"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className="font-headline text-3xl font-bold text-primary">{event.day}</span>
                      <span className="font-label text-xs font-bold uppercase py-1 px-3 bg-secondary-container rounded-full text-on-secondary-container">{event.month}</span>
                    </div>
                    <h3 className="font-headline text-xl font-bold mb-2">{event.title}</h3>
                    <p className="text-sm text-on-surface-variant">{event.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Curriculum Foundations */}
        <section id="curriculum" className="py-32 px-8 scroll-mt-20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <span className="font-label text-primary font-bold tracking-widest uppercase">Curriculum Foundations</span>
                <h2 className="font-headline text-5xl text-on-surface mt-4">Nurturing the Wisdom Within</h2>
              </div>
              <p className="font-body text-on-surface-variant md:w-1/3">
                Our program is meticulously tailored for every stage of a student's spiritual journey, from curious minds to deep practitioners.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[800px]">
              <Link to="/curriculum/early-learners" className="md:col-span-8 group relative overflow-hidden rounded-2xl bg-surface-container-low transition-all duration-500 hover:scale-[1.01] block">
                <img 
                  alt="Early Learners" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGQ0IfhIa7c9XbGRmjWM2wrJTP72Pohu3vbYpiq5ZXB0ONq0SlSRh5uUdfho1CsRBXNQcc6JvtpG456lA1-Ps_nzK5EOXNo0fAkP9wwujhjVTDzHWMh1azSbj63qrEsD-2WZeyC64O54qt15wCuaDc-7381gAms3Rb5FkSLEiCNDvO9Yu3iAZEuK9bZSYy2TdlH3gUT9ZShzP__EbHcclU-XvRG5nY2sHoDn3S6DnEgx47DGnwKOiCszqp_XTnTOCePvvHAAF4d5k"
                  referrerPolicy="no-referrer"
                />
                <div className="relative h-full p-12 flex flex-col justify-end bg-gradient-to-t from-background via-transparent to-transparent">
                  <span className="font-label text-xs font-bold bg-primary text-on-primary px-4 py-1.5 rounded-full w-fit mb-4">Ages 5-8</span>
                  <h3 className="font-headline text-4xl mb-4 text-on-surface group-hover:text-primary transition-colors">Early Learners</h3>
                  <p className="font-body text-on-surface-variant max-w-md">Introducing the fundamentals of mindfulness and kindness through storytelling and creative play.</p>
                </div>
              </Link>
              <Link to="/curriculum/primary-path" className="md:col-span-4 group relative overflow-hidden rounded-2xl bg-surface-container-low transition-all duration-500 hover:scale-[1.01] block">
                <img 
                  alt="Primary School" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-30" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_hcvEAtVJgCmTiBcNEQQfHLErVe3OZ3HGBlQatr9l5cxcz3VT96BoCsfpyb8IzNokpsTDN5jJFaxsQkOgkD1bvBhgkgJO75bxWZ2f6l-c2k4rDesEMrAuKTYPu-YQEe_Rfim7hvUtXFOkU2MQoyaZPHdOCO67TcQM-aT5ng7tc1teo7AKml4IZphs5i4QRAeSzufNiEVRWZ3exnZmdL3fEIL7QQB1yhdIpYQRFK2ccwBUKjupBJnxu6s1kSO9QEjVJZsiTtbhEQ8"
                  referrerPolicy="no-referrer"
                />
                <div className="relative h-full p-10 flex flex-col justify-end bg-gradient-to-t from-background via-transparent to-transparent">
                  <span className="font-label text-xs font-bold bg-primary text-on-primary px-4 py-1.5 rounded-full w-fit mb-4">Ages 9-12</span>
                  <h3 className="font-headline text-3xl mb-4 text-on-surface group-hover:text-primary transition-colors">Primary Path</h3>
                  <p className="font-body text-on-surface-variant">Exploring the Jataka tales and basic Dhamma principles in an interactive environment.</p>
                </div>
              </Link>
              <Link to="/curriculum/dhamma-scholars" className="md:col-span-4 group relative overflow-hidden rounded-2xl bg-surface-container-low transition-all duration-500 hover:scale-[1.01] block">
                <img 
                  alt="Advanced Studies" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-30" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBU04B7KNjVqCgbkvzifMPWjDe0VPjDV9yPxdtHCOSySO0wnW_rhWdC7B6d5A_02vhGH1t_sbbD1q0jIDpYYsbjYF8HEuW7WwYNHndXXgAnuzx6Js3v5VHLi2_eAya1ha_dCJqCGZioK0EZ-0JbA6HXa9UXc9tZRZ1TlBCWezJTEnczjVdFY-yEEJx_Bs4jstIlJG1vpjvOQVRFMAZAwaFC-VWGnplj5Z4nzleNTlI7u8SCT8MmFfUQtREn2O0XeIqJicQUqBySNsM"
                  referrerPolicy="no-referrer"
                />
                <div className="relative h-full p-10 flex flex-col justify-end bg-gradient-to-t from-background via-transparent to-transparent">
                  <span className="font-label text-xs font-bold bg-primary text-on-primary px-4 py-1.5 rounded-full w-fit mb-4">Ages 13-18</span>
                  <h3 className="font-headline text-3xl mb-4 text-on-surface group-hover:text-primary transition-colors">Dhamma Scholars</h3>
                  <p className="font-body text-on-surface-variant">Deep dives into the Abhidhamma and practical application of the Eightfold Path in modern life.</p>
                </div>
              </Link>
              <Link to="/curriculum/adult-education" className="md:col-span-8 group relative overflow-hidden rounded-2xl bg-surface-container-low transition-all duration-500 hover:scale-[1.01] block">
                <img 
                  alt="Adult Programs" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhYDkeZhgvIM2DlxqeV97ntdJFalgrdaDYybfWDLuFKIP6NNVtqhqAF7HRxxJkNqBx2BR3FRfTYu9H4akQo9dv7jplvGtdiQweqcBxF8neMPNxpBHzeoTQClFMGvbfeD0YNcMsMePHcI3sjMzLLOcReIIsVwl8Ix1QTMpytFRc4VryAf2dI2P_-K0S_lDOFQUipcWaTow58HhALv1XyIb0fm4fs3k2pHQelub24Auv4ZVybwHTE2GiHg7y1H9LU1sBNOAS7Cbo9CA"
                  referrerPolicy="no-referrer"
                />
                <div className="relative h-full p-12 flex flex-col justify-end bg-gradient-to-t from-background via-transparent to-transparent">
                  <span className="font-label text-xs font-bold bg-primary text-on-primary px-4 py-1.5 rounded-full w-fit mb-4">Continuing Education</span>
                  <h3 className="font-headline text-4xl mb-4 text-on-surface group-hover:text-primary transition-colors">The Wisdom Portal</h3>
                  <p className="font-body text-on-surface-variant max-w-md">A space for parents and adults to continue their spiritual growth alongside the younger generation.</p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Reflection Quote */}
        <section className="bg-tertiary-container py-24 px-8 text-center overflow-hidden relative">
          <div className="absolute -left-20 top-0 opacity-10">
            <Leaf className="w-[300px] h-[300px]" />
          </div>
          <div className="max-w-5xl mx-auto relative z-10">
            <blockquote className="font-headline italic text-3xl md:text-5xl text-on-tertiary-container leading-tight">
              "Health is the greatest gift, contentment the greatest wealth, faithfulness the best relationship."
            </blockquote>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container py-12 px-8 mt-20">
        <div className="flex flex-col items-center justify-center space-y-6 text-center w-full">
          <div className="font-headline text-2xl italic text-primary">AIBMC Dhamma School</div>
          <div className="flex flex-wrap justify-center gap-8 font-label text-xs uppercase tracking-widest text-on-surface-variant">
            <a className="hover:text-primary transition-colors" href="#">Contact Us</a>
            <a className="hover:text-primary transition-colors" href="#">Privacy Sanctuary</a>
            <a className="hover:text-primary transition-colors" href="#">Temple Map</a>
            <a className="hover:text-primary transition-colors" href="#">Dhamma Resources</a>
          </div>
          <div className="flex gap-6 py-4">
            <a className="text-primary hover:scale-110 transition-transform" href="#"><Mail /></a>
            <a className="text-primary hover:scale-110 transition-transform" href="#"><MapPin /></a>
            <a className="text-primary hover:scale-110 transition-transform" href="#"><Phone /></a>
          </div>
          <p className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant/60 max-w-xl">
            © 2024 AIBMC Dhamma School. All Rights Reserved. May all beings be well, happy and peaceful.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
