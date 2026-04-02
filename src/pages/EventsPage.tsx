import React, { useState, useEffect, useContext } from 'react';
import { supabase } from '../lib/supabase';
import { AuthContext } from '../contexts/AuthContext';
import { Clock, Plus, Trash2, Pencil, ArrowRight, ChevronLeft, ChevronRight, Send, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

const EventsPage: React.FC = () => {
  const { profile, user, session } = useContext(AuthContext);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Calendar State
  const [currentDate, setCurrentDate] = useState(new Date());

  // Form State for Teachers
  const [showForm, setShowForm] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [isPublic, setIsPublic] = useState(true);

  const isTeacher = profile?.role === 'teacher';

  useEffect(() => {
    fetchEvents();
  }, [user]);

  const fetchEvents = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('calendar_events')
      .select('*')
      .order('start_time', { ascending: true });
      
    if (data) setEvents(data);
    setLoading(false);
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setStartTime('');
    setEndTime('');
    setIsPublic(true);
    setEditingEventId(null);
    setShowForm(false);
  };

  const handleEditEvent = (event: any) => {
    setEditingEventId(event.id);
    setTitle(event.title);
    setDescription(event.description || '');
    // Convert ISO to datetime-local format (YYYY-MM-DDTHH:mm)
    setStartTime(new Date(event.start_time).toISOString().slice(0, 16));
    setEndTime(new Date(event.end_time).toISOString().slice(0, 16));
    setIsPublic(event.is_public ?? true);
    setShowForm(true);
  };

  const handleSubmitEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    const startIso = new Date(startTime).toISOString();
    const endIso = new Date(endTime).toISOString();

    if (editingEventId) {
      // Update existing event
      const { error } = await supabase.from('calendar_events').update({
        title,
        description,
        start_time: startIso,
        end_time: endIso,
        is_public: isPublic,
      }).eq('id', editingEventId);

      if (!error) {
        resetForm();
        fetchEvents();
      } else {
        alert("Error updating event: " + error.message);
      }
    } else {
      // Insert new event
      const { error } = await supabase.from('calendar_events').insert([{
        title,
        description,
        start_time: startIso,
        end_time: endIso,
        is_public: isPublic,
        created_by: user.id
      }]);

      if (!error) {
        resetForm();
        fetchEvents();
      } else {
        alert("Error adding event: " + error.message);
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    const { error } = await supabase.from('calendar_events').delete().eq('id', id);
    if (!error) {
      fetchEvents();
    }
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDatePill = (isoString: string) => {
    const date = new Date(isoString);
    return {
      month: date.toLocaleDateString('en-US', { month: 'short' }),
      day: date.toLocaleDateString('en-US', { day: '2-digit' })
    }
  };

  // Calendar Engine
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth(); // 0-based
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 for Sun, 6 for Sat
  const prevMonthTotalDays = new Date(year, month, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const monthName = currentDate.toLocaleString('default', { month: 'long' });

  // Map theme colors sequentially for calendar event styling based on index
  const themeColors = [
    { bg: 'bg-primary-container/20', border: 'border-primary', text: 'text-on-primary-container' },
    { bg: 'bg-secondary-container/20', border: 'border-secondary', text: 'text-on-secondary-container' },
    { bg: 'bg-tertiary-container/20', border: 'border-tertiary', text: 'text-on-tertiary-container' },
  ];

  return (
    <div className="font-body selection:bg-primary-container selection:text-on-primary-container min-h-screen bg-background text-on-surface">
      
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 bg-[#faf9f6]/80 backdrop-blur-xl shadow-sm transition-all">
        <nav className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <Link to="/" className="flex items-center gap-3">
            <img 
              alt="AIBMC Dhamma School Logo" 
              className="h-12 w-auto object-contain" 
              src="https://lh3.googleusercontent.com/aida/ADBb0uhVg66fDwC-27F4YPuBINjTkNRs8aeR48OBZfyczTdiZVvgTgY_CnX0CPNdaZPbyMYtkZ8ChT4GIkmBTkxsJJ4ezuMWMaMw7qq7spTB131RfzkyvQIs3l0L4Xh42b2G6pZXtgZ_4dTqfm1SNwVr6DWow9iqcxCS41f3Ql4sR_Nu3dD94ihC-R_7UGHFr3TQPdL16rM8sCiWRL9sQZSfRwwmWFJDUekpo4NN4NJCBfnmr-lHLsbNPZHXKexHcs5y7Si6DFqnkfrQqw"
            />
            <span className="text-2xl font-serif italic text-primary">AIBMC Dhamma School</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-on-surface-variant hover:text-primary transition-colors font-sans leading-relaxed hover:scale-105 duration-300">Home</Link>
            <a href="/#curriculum" className="text-on-surface-variant hover:text-primary transition-colors font-sans leading-relaxed hover:scale-105 duration-300">Curriculum</a>
            <Link to="/events" className="text-primary font-bold border-b-2 border-primary pb-1 font-sans leading-relaxed hover:scale-105 duration-300">Events</Link>
          </div>
          {session ? (
            <Link to={profile?.role === 'teacher' ? '/teacher' : '/parent'}>
              <button className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-label font-bold hover:scale-105 active:scale-95 transition-all shadow-sm">
                  Dashboard
              </button>
            </Link>
          ) : (
            <Link to="/auth">
              <button className="bg-primary text-on-primary px-6 py-2.5 rounded-full font-label font-bold hover:scale-105 active:scale-95 transition-all shadow-sm">
                  Login
              </button>
            </Link>
          )}
        </nav>
      </header>

      <main className="pt-24 min-h-screen">
        {/* Hero Section */}
        <section className="relative h-[409px] md:h-[512px] flex items-center justify-center overflow-hidden mb-12">
          <div className="absolute inset-0 bg-surface-container-low">
            <img 
              alt="Sacred Temple" 
              className="w-full h-full object-cover opacity-30 mix-blend-multiply" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuByrww7WPiPg5ZPvtU82Zq3-4NCUpVcaNt5gn32qEkfvjTYcepB9aAqtlFi2GYN94B4sY5eFyc7ARJuYKj9HmtpWnLAh7eoR5Jnjz6pmwZkb0jKQLgc51Ng1mpOY_7w04RIopb7bbud8CVExeSGDkMSqHsGOAMfO0BM42h4ioNm1EkqeoxlIDcz37id1fGxC3M3eZNXyeeLHH_CE54ZRw66-WZtb7QlBJD3XKaH5Or-lvFei3Z7GC0QXfd6Vr1GloT4KHTQPwlCBSQ"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background"></div>
          </div>
          <div className="relative z-10 text-center px-6">
            <h1 className="font-headline text-5xl md:text-7xl text-on-surface tracking-tight mb-4">Sacred Gatherings & Events</h1>
            <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
                A curated calendar of mindfulness, community devotion, and profound wisdom.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-8 flex flex-col lg:flex-row gap-12">
          {/* Calendar Section (Left) */}
          <div className="w-full lg:w-2/3 space-y-8">
            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-[0_32px_64px_-12px_rgba(83,68,57,0.06)] overflow-hidden">
              <div className="flex items-center justify-between mb-10">
                <h2 className="font-headline text-3xl text-on-surface">{monthName} {year}</h2>
                <div className="flex gap-4">
                  <button onClick={prevMonth} className="p-2 rounded-full hover:bg-surface-container transition-colors">
                      <ChevronLeft className="text-primary w-6 h-6" />
                  </button>
                  <button onClick={nextMonth} className="p-2 rounded-full hover:bg-surface-container transition-colors">
                      <ChevronRight className="text-primary w-6 h-6" />
                  </button>
                </div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }} className="text-center font-label text-xs font-bold tracking-widest text-on-surface-variant uppercase mb-6">
                <div className="py-2">Sun</div>
                <div className="py-2">Mon</div>
                <div className="py-2">Tue</div>
                <div className="py-2">Wed</div>
                <div className="py-2">Thu</div>
                <div className="py-2">Fri</div>
                <div className="py-2">Sat</div>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }} className="gap-px bg-outline-variant/10 rounded-lg overflow-hidden border border-outline-variant/20">
                {/* Previous Month Placeholder Days */}
                {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                  <div key={`prev-${i}`} className="bg-surface-container-lowest h-32 p-3 text-on-surface-variant/40">
                    {prevMonthTotalDays - firstDayOfMonth + 1 + i}
                  </div>
                ))}

                {/* Current Month Days */}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const dayNum = i + 1;
                  
                  // Collect events for this day
                  const dayEvents = events.filter(e => {
                    const eDate = new Date(e.start_time);
                    return eDate.getDate() === dayNum && eDate.getMonth() === month && eDate.getFullYear() === year;
                  });

                  // If it has events, use the hover container class
                  const hasEvents = dayEvents.length > 0;
                  
                  return (
                    <div key={`day-${dayNum}`} className={`bg-surface-container-lowest h-32 p-3 ${hasEvents ? 'relative group cursor-pointer hover:bg-surface-container-low transition-colors' : ''}`}>
                      <span className="font-body text-base">{dayNum}</span>
                      
                      {/* Event overlays */}
                      {hasEvents && (
                        <div className="absolute flex flex-col gap-1 bottom-1 left-1 right-1">
                          {dayEvents.slice(0, 3).map((evt, idx) => {
                            const theme = themeColors[idx % themeColors.length];
                            return (
                              <div key={evt.id} className={`${theme.bg} p-1 rounded-md border-l-2 ${theme.border}`}>
                                <p className={`text-[9px] font-bold ${theme.text} truncate`}>{evt.title}</p>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Next Month Placeholder Days */}
                {Array.from({ length: (7 - ((firstDayOfMonth + daysInMonth) % 7)) % 7 }).map((_, i) => (
                  <div key={`next-${i}`} className="bg-surface-container-lowest h-32 p-3 text-on-surface-variant/40">
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>

            {/* Reflection Quote directly beneath calendar */}
            <div className="bg-tertiary-container text-on-tertiary-container rounded-xl p-16 text-center space-y-6 shadow-sm">
                <Quote className="w-10 h-10 mx-auto opacity-50" />
                <p className="font-headline text-3xl leading-relaxed italic">
                    "The way is not in the sky. The way is in the heart."
                </p>
                <p className="font-label text-sm uppercase tracking-[0.2em] font-bold opacity-75">— The Buddha</p>
            </div>
          </div>

          {/* Sidebar / Highlights (Right) */}
          <aside className="w-full lg:w-1/3 space-y-8">
            <div className="bg-surface-container-low rounded-xl p-8 sticky top-28 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h3 className="font-headline text-2xl text-on-surface">Upcoming Highlights</h3>
                {isTeacher && (
                  <button onClick={() => { if (showForm) { resetForm(); } else { setShowForm(true); } }} className="bg-white text-primary p-2 rounded-full shadow-sm hover:scale-105 border border-primary/20">
                     <Plus className="w-5 h-5"/>
                  </button>
                )}
              </div>

              {/* Teacher Form overlay */}
              <AnimatePresence>
                {isTeacher && showForm && (
                  <motion.form 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    onSubmit={handleSubmitEvent} 
                    className="mb-8 p-4 bg-white rounded-xl shadow-md border border-primary/20 space-y-4"
                  >
                    <h4 className="font-bold text-sm text-on-surface">{editingEventId ? 'Edit Event' : 'New Event'}</h4>
                    <input type="text" required value={title} onChange={e=>setTitle(e.target.value)} placeholder="Event Title" className="w-full text-sm p-3 bg-surface-container-lowest border border-outline-variant rounded-lg" />
                    <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description (optional)" rows={2} className="w-full text-sm p-3 bg-surface-container-lowest border border-outline-variant rounded-lg resize-none" />
                    <div className="flex flex-col gap-2">
                      <label className="text-xs text-on-surface-variant font-medium">Start Time</label>
                      <input type="datetime-local" required value={startTime} onChange={e=>setStartTime(e.target.value)} className="w-full text-sm p-3 border border-outline-variant rounded-lg" />
                      <label className="text-xs text-on-surface-variant font-medium">End Time</label>
                      <input type="datetime-local" required value={endTime} onChange={e=>setEndTime(e.target.value)} className="w-full text-sm p-3 border border-outline-variant rounded-lg" />
                    </div>
                    <label className="flex items-center gap-2 text-sm text-on-surface-variant font-medium">
                       <input type="checkbox" checked={isPublic} onChange={e => setIsPublic(e.target.checked)} className="w-4 h-4 text-primary" />
                       Public Event
                    </label>
                    <div className="flex gap-2">
                      <button type="submit" className="flex-1 bg-primary text-on-primary rounded-full py-3 text-sm font-bold">{editingEventId ? 'Save Changes' : 'Publish Event'}</button>
                      {editingEventId && (
                        <button type="button" onClick={resetForm} className="px-4 py-3 text-sm font-bold text-on-surface-variant bg-surface-container rounded-full hover:bg-surface-container-high transition-colors">Cancel</button>
                      )}
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              <div className="space-y-10">
                {loading ? (
                    <span className="text-on-surface-variant text-sm italic">Locating schedule...</span>
                ) : events.length === 0 ? (
                    <span className="text-on-surface-variant text-sm">No events scheduled.</span>
                ) : events.slice(0, 5).map((event, idx) => {
                  const badge = formatDatePill(event.start_time);
                  
                  // Rotate highlight block colors for aesthetic
                  const blockTheme = idx % 3 === 0 ? { bg: 'bg-primary-fixed', text: 'text-on-primary-fixed-variant' } 
                                : idx % 3 === 1 ? { bg: 'bg-secondary-fixed', text: 'text-on-secondary-fixed-variant' } 
                                : { bg: 'bg-tertiary-fixed', text: 'text-on-tertiary-fixed-variant' }

                  return (
                    <div key={event.id} className="group relative">
                      <div className="flex items-start gap-4">
                          <div className={`${blockTheme.bg} w-14 h-14 rounded-xl flex flex-col items-center justify-center flex-shrink-0 shadow-sm border border-black/5`}>
                              <span className={`font-label text-[10px] font-bold ${blockTheme.text} uppercase`}>{badge.month}</span>
                              <span className={`font-headline text-xl ${blockTheme.text}`}>{badge.day}</span>
                          </div>
                          <div className="space-y-1">
                              <h4 className="font-bold text-on-surface group-hover:text-primary transition-colors pr-6">{event.title}</h4>
                              <p className="text-sm text-on-surface-variant flex items-center gap-1">
                                  <Clock className="w-4 h-4" /> {formatTime(event.start_time)}
                              </p>
                              {!event.is_public && <span className="text-[10px] text-error font-bold uppercase tracking-widest block mt-1">School Only</span>}
                          </div>
                      </div>
                      
                      <div className="mt-4 pl-[72px] flex items-center justify-between">
                          <button className="text-primary font-label text-xs font-bold uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all">
                              More Info <ArrowRight className="w-3 h-3" />
                          </button>
                          {isTeacher && (
                           <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                             <button onClick={() => handleEditEvent(event)} className="text-primary hover:text-primary/80 transition-colors bg-primary-fixed rounded-full p-1.5 shadow-sm" title="Edit Event">
                               <Pencil className="w-3 h-3" />
                             </button>
                             <button onClick={() => handleDelete(event.id)} className="text-error hover:text-red-700 transition-colors bg-error-container rounded-full p-1.5 shadow-sm" title="Delete Event">
                               <Trash2 className="w-3 h-3" />
                             </button>
                           </div>
                         )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Mailing List Form */}
              <div className="mt-12 pt-8 border-t border-outline-variant/20">
                  <p className="font-body text-sm text-on-surface-variant leading-relaxed italic mb-6">
                      Join our mailing list to receive weekly updates on teachings and special gatherings.
                  </p>
                  <div className="flex gap-2">
                      <input 
                        type="email" 
                        placeholder="Your Email" 
                        className="flex-1 bg-surface-container-highest border-none rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none" 
                      />
                      <button className="bg-primary text-on-primary p-2.5 rounded-lg hover:scale-105 active:scale-95 transition-all shadow-sm flex items-center justify-center">
                          <Send className="w-4 h-4"/>
                      </button>
                  </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full rounded-t-[1.5rem] mt-20 bg-[#efeeeb] dark:bg-[#121412]">
          <div className="flex flex-col md:flex-row justify-between items-center px-12 py-10 gap-6 max-w-7xl mx-auto">
              <div className="flex flex-col items-center md:items-start gap-2">
                  <span className="font-serif text-lg text-[#1a1c1a] dark:text-[#faf9f6]">AIBMC Dhamma School</span>
                  <p className="font-sans text-sm tracking-wide text-[#534439] dark:text-[#d8c3b4]">© 2024 AIBMC Dhamma School. All rights reserved.</p>
              </div>
              <div className="flex flex-wrap justify-center gap-6">
                  <a className="font-sans text-sm tracking-wide text-[#534439] dark:text-[#d8c3b4] hover:text-[#8c5000] dark:hover:text-[#fca13f] transition-colors" href="#">Privacy Policy</a>
                  <a className="font-sans text-sm tracking-wide text-[#534439] dark:text-[#d8c3b4] hover:text-[#8c5000] dark:hover:text-[#fca13f] transition-colors" href="#">Terms of Service</a>
                  <a className="font-sans text-sm tracking-wide text-[#534439] dark:text-[#d8c3b4] hover:text-[#8c5000] dark:hover:text-[#fca13f] transition-colors" href="#">Contact Us</a>
                  <a className="font-sans text-sm tracking-wide text-[#534439] dark:text-[#d8c3b4] hover:text-[#8c5000] dark:hover:text-[#fca13f] transition-colors" href="#">Sitemap</a>
              </div>
          </div>
      </footer>
    </div>
  );
};

export default EventsPage;
