import React, { useContext, useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Bell, 
  Settings, 
  Flower2, 
  Home, 
  Users, 
  BookOpen, 
  BarChart2, 
  HelpCircle, 
  LogOut, 
  Play, 
  SkipBack, 
  SkipForward, 
  CheckCircle, 
  AlertTriangle, 
  Mail, 
  Calendar, 
  Heart, 
  ChevronRight, 
  Clock, 
  Trees, 
  Quote,
  Loader2,
  Trash2
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { ParentOnboarding } from '../components/parent/ParentOnboarding';

const ParentDashboard: React.FC = () => {
  const { profile, signOut } = useContext(AuthContext);
  const navigate = useNavigate();
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchStudents = async () => {
    if (!profile) return;
    try {
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .eq('parent_id', profile.id)
        .order('created_at', { ascending: true });
      if (error) throw error;
      setStudents(data || []);
    } catch (err) {
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (profile) {
      fetchStudents();
    }
  }, [profile]);

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  const handleRemoveStudent = async (id: string) => {
    if (!window.confirm("Are you sure you want to remove this child?")) return;
    try {
      const { error } = await supabase.from('students').delete().eq('id', id);
      if (error) throw error;
      setStudents(students.filter(s => s.id !== id));
    } catch (err: any) {
      alert("Error removing student: " + err.message);
    }
  };

  if (loading) {
    return <div className="h-screen bg-surface flex items-center justify-center"><Loader2 className="w-10 h-10 animate-spin text-primary" /></div>;
  }

  if (students.length === 0) {
    return <ParentOnboarding onComplete={fetchStudents} />;
  }

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen">
      {/* TopNavBar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-outline-variant/10">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-screen-2xl mx-auto h-20">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-3">
              <img 
                alt="Logo" 
                className="h-12 w-auto object-contain" 
                src="https://lh3.googleusercontent.com/aida/ADBb0uhVg66fDwC-27F4YPuBINjTkNRs8aeR48OBZfyczTdiZVvgTgY_CnX0CPNdaZPbyMYtkZ8ChT4GIkmBTkxsJJ4ezuMWMaMw7qq7spTB131RfzkyvQIs3l0L4Xh42b2G6pZXtgZ_4dTqfm1SNwVr6DWow9iqcxCS41f3Ql4sR_Nu3dD94ihC-R_7UGHFr3TQPdL16rM8sCiWRL9sQZSfRwwmWFJDUekpo4NN4NJCBfnmr-lHLsbNPZHXKexHcs5y7Si6DFqnkfrQqw"
              />
              <span className="font-headline text-2xl font-bold text-primary tracking-tighter">AIBMC Dhamma School</span>
            </Link>
            <div className="hidden md:flex gap-6 items-center ml-4 border-l border-outline-variant/30 pl-8">
              <a className="text-primary border-b-2 border-primary pb-1 font-headline text-sm tracking-tight" href="#">Dashboard</a>
              <a className="text-on-surface-variant hover:text-primary font-headline text-sm tracking-tight transition-all" href="#">Curriculum</a>
              <a className="text-on-surface-variant hover:text-primary font-headline text-sm tracking-tight transition-all" href="#">Library</a>
              <a className="text-on-surface-variant hover:text-primary font-headline text-sm tracking-tight transition-all" href="#">Events</a>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button className="bg-primary text-on-primary px-5 py-2 rounded-full text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-all">
              Select Student
              <ChevronRight className="w-4 h-4 rotate-90" />
            </button>
            <div className="flex gap-4 items-center">
              <Bell className="text-on-surface-variant cursor-pointer hover:text-primary transition-colors" />
              <Settings className="text-on-surface-variant cursor-pointer hover:text-primary transition-colors" />
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-on-surface-variant hover:text-error hover:bg-error-container rounded-full transition-all"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
            <img 
              alt="Parent Profile" 
              className="w-10 h-10 rounded-full border-2 border-primary-container object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmKsImyhRLGdYu7xXhXDzNWGHaXW-ditlp2nqNcH9osuuDaG89TZPw90Xkx1oGpCGPkJOr9UBLNPCZtBshwASfUKuO6VAN__n7cSS2Dl9omPnPK9cNbzrIHwW2VKxptkOSGIMfe69VK1PA6uzb-rOWSkWbmyQCyQ-zGNJRlvCuAbGOV1YmbGFx7IMa027jMFeCwI-KwQvplQwhgQ6GoAp3xHHDi9AnYbsrSj2Lku6dPv3JA5qt5L0N71pPppbZVOWIghn9LT5RjWU"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </nav>

      {/* SideNavBar */}
      <aside className="fixed left-0 top-0 flex flex-col h-full p-6 pt-24 z-40 bg-background w-72 border-r border-outline-variant/10 overflow-y-auto">
        <div className="mb-10 px-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center text-on-primary-container shadow-sm">
              <Flower2 />
            </div>
            <div>
              <h2 className="font-headline text-xl text-primary leading-tight">The Sanctuary</h2>
              <p className="text-xs text-on-surface-variant font-medium tracking-wide">Parental Guidance</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 space-y-2">
          <a className="flex items-center gap-4 px-4 py-3 text-on-surface-variant hover:bg-surface-container rounded-xl transition-colors text-sm font-medium tracking-wide" href="#">
            <Home className="w-5 h-5" /> Home
          </a>
          <a className="flex items-center gap-4 px-4 py-3 bg-surface-container text-primary rounded-xl font-bold text-sm tracking-wide" href="#">
            <Users className="w-5 h-5" /> Family Overview
          </a>
          
          {/* Integrated Sutta Player */}
          <div className="mt-6 pt-6 border-t border-outline-variant/20">
            <div className="bg-surface-container-low rounded-2xl p-4 mb-4">
              <div className="flex items-center gap-3 mb-3">
                <BookOpen className="text-primary w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Sutta Audio</span>
              </div>
              <div className="mb-4">
                <p className="text-sm font-bold text-on-surface truncate">Maha Mangala Sutta</p>
                <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Chapter 2 • 04:12 Remaining</p>
              </div>
              <div className="flex items-center justify-between mb-4">
                <SkipBack className="w-5 h-5 cursor-pointer" />
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white shadow-lg cursor-pointer">
                  <Play className="w-5 h-5 fill-current" />
                </div>
                <SkipForward className="w-5 h-5 cursor-pointer" />
              </div>
              <div className="space-y-2 max-h-32 overflow-y-auto pr-1">
                <div className="flex items-center justify-between text-[11px] p-2 bg-white rounded-lg border border-outline-variant/10">
                  <span className="font-medium text-primary">01. Gatha Morning Prayer</span>
                  <div className="flex gap-0.5 items-end h-3">
                    <div className="w-0.5 bg-primary h-full animate-pulse"></div>
                    <div className="w-0.5 bg-primary h-2/3 animate-pulse delay-75"></div>
                    <div className="w-0.5 bg-primary h-1/2 animate-pulse delay-150"></div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px] p-2 hover:bg-surface-container-highest/50 rounded-lg transition-colors cursor-pointer text-on-surface-variant">
                  <span>02. Metta Bhavana</span>
                  <span>05:30</span>
                </div>
              </div>
            </div>
          </div>

          <a className="flex items-center gap-4 px-4 py-3 text-on-surface-variant hover:bg-surface-container rounded-xl transition-colors text-sm font-medium tracking-wide" href="#">
            <BarChart2 className="w-5 h-5" /> Progress Reports
          </a>
          <a className="flex items-center gap-4 px-4 py-3 text-on-surface-variant hover:bg-surface-container rounded-xl transition-colors text-sm font-medium tracking-wide" href="#">
            <BookOpen className="w-5 h-5" /> Resources
          </a>
        </nav>
        <div className="mt-auto space-y-2 pt-6 border-t border-outline-variant/20">
          <a className="flex items-center gap-4 px-4 py-3 text-on-surface-variant hover:bg-surface-container rounded-xl transition-colors text-sm font-medium" href="#">
            <HelpCircle className="w-5 h-5" /> Support
          </a>
          <a className="flex items-center gap-4 px-4 py-3 text-on-surface-variant hover:bg-surface-container rounded-xl transition-colors text-sm font-medium" href="#">
            <LogOut className="w-5 h-5" /> Logout
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-72 pt-24 px-12 pb-12 min-h-screen overflow-x-hidden">
        <header className="mb-12 max-w-4xl">
          <h1 className="font-headline text-5xl text-on-surface font-bold tracking-tight mb-4">Welcome back, {profile?.full_name.split(' ')[0] || 'Parent'}.</h1>
          <p className="text-on-surface-variant text-lg leading-relaxed max-w-2xl">
            May your day be filled with mindfulness. You have <span className="text-tertiary font-bold">{students.length} student{students.length > 1 ? 's' : ''}</span> progressing through their modules.
          </p>
        </header>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Family Overview Column */}
          <div className="xl:col-span-2 space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-2xl text-on-surface">Family Overview</h2>
              <button 
                onClick={() => setStudents([])} 
                className="text-primary font-bold text-sm uppercase tracking-widest hover:underline transition-all"
              >
                Add Student
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {students.map((student, idx) => (
                <motion.div 
                  key={student.id} 
                  whileHover={{ y: -4 }} 
                  className="bg-white rounded-2xl p-8 shadow-sm border border-outline-variant/10 relative group cursor-pointer"
                  onClick={() => navigate(`/student/${student.id}`, { state: { student } })}
                >
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleRemoveStudent(student.id); }}
                    className="absolute top-4 right-4 p-2 bg-error-container/50 text-error rounded-xl hover:opacity-80 transition-opacity opacity-0 group-hover:opacity-100 z-10" 
                    title="Remove Student"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <div className="flex items-start justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-full ${idx % 2 === 0 ? 'bg-primary-fixed border-primary-container' : 'bg-tertiary-fixed border-tertiary-container'} flex items-center justify-center border-2`}>
                        <span className={`font-headline text-xl font-bold ${idx % 2 === 0 ? 'text-on-primary-fixed' : 'text-on-tertiary-fixed'}`}>
                          {student.student_name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-headline text-xl font-bold text-on-surface">{student.student_name}</h3>
                        <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant/70">{student.grade_level}</p>
                      </div>
                    </div>
                    <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">Active</span>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.15em] text-on-surface-variant mb-3 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-primary"></span>
                        Click to view assignments
                      </h4>
                      <div className="bg-surface-container-low p-3 rounded-xl flex items-center justify-between">
                        <span className="text-sm font-medium text-on-surface">View worksheets & lessons →</span>
                        <ChevronRight className="text-primary w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Quick Access Column */}
          <div className="space-y-8">
            <h2 className="font-headline text-2xl text-on-surface">Quick Access</h2>
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Contact Teacher' },
                { icon: Calendar, label: 'School Calendar' },
                { icon: Heart, label: 'Dana Contributions' },
              ].map((item, i) => (
                <button key={i} className="w-full bg-white border border-outline-variant/20 p-5 rounded-2xl flex items-center justify-between group hover:bg-primary transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary-fixed-dim/20 rounded-full flex items-center justify-center text-primary group-hover:text-white transition-colors">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-sm text-on-surface group-hover:text-white transition-colors">{item.label}</span>
                  </div>
                  <ChevronRight className="text-on-surface-variant group-hover:text-white transition-colors w-5 h-5" />
                </button>
              ))}
            </div>
            {/* Upcoming Event Card */}
            <div className="mt-12 bg-tertiary-container/20 rounded-3xl p-8 border border-tertiary-container/30 relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-[10px] font-bold uppercase tracking-widest text-tertiary mb-2">Upcoming Event</p>
                <h3 className="font-headline text-2xl font-bold text-on-tertiary-container mb-4">Vesak Poya Full Moon Observance</h3>
                <div className="flex items-center gap-2 text-on-tertiary-container/80 text-sm mb-6">
                  <Clock className="w-4 h-4" />
                  <span>May 23, 09:00 AM</span>
                </div>
                <button className="bg-tertiary text-on-tertiary px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-all">RSVP Now</button>
              </div>
              <Trees className="absolute -bottom-8 -right-8 w-32 h-32 text-tertiary/10 rotate-12" />
            </div>
          </div>
        </section>

        {/* Reflection Quote */}
        <section className="mt-20 py-24 bg-tertiary-container/10 rounded-[3rem] text-center px-12">
          <Quote className="w-10 h-10 text-primary mx-auto mb-6" />
          <blockquote className="font-headline text-3xl md:text-4xl text-on-surface max-w-4xl mx-auto leading-relaxed italic">
            "The mind is everything. What you think you become. Teach your children the path of wisdom, and they shall find eternal peace."
          </blockquote>
          <p className="mt-8 font-label font-bold uppercase tracking-widest text-on-surface-variant/60 text-sm">Traditional Dhamma Guidance</p>
        </section>
      </main>
    </div>
  );
};

export default ParentDashboard;
