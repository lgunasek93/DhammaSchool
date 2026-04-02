import React, { useContext, useState } from 'react';
import { 
  Search, Flower2, LayoutDashboard, BookOpen, Download, Music, 
  Megaphone, Settings, HelpCircle, LogOut, Users
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

import { DashboardTab } from '../components/teacher/DashboardTab';
import { WorksheetsTab } from '../components/teacher/WorksheetsTab';
import { LessonsTab } from '../components/teacher/LessonsTab';
import { AudioTab } from '../components/teacher/AudioTab';
import { AnnouncementsTab } from '../components/teacher/AnnouncementsTab';
import { StudentsTab } from '../components/teacher/StudentsTab';

const TeacherDashboard: React.FC = () => {
  const { signOut, profile } = useContext(AuthContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardTab profile={profile} />;
      case 'lessons': return <LessonsTab />;
      case 'worksheets': return <WorksheetsTab />;
      case 'audio': return <AudioTab />;
      case 'announcements': return <AnnouncementsTab />;
      case 'students': return <StudentsTab />;
      default: return <DashboardTab profile={profile} />;
    }
  };

  return (
    <div className="bg-background min-h-screen font-body flex flex-col">
      {/* TopNavBar */}
      <header className="bg-background/80 backdrop-blur-xl sticky top-0 z-50 border-b border-outline-variant/10">
        <div className="flex justify-between items-center w-full px-8 max-w-screen-2xl mx-auto h-20">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center">
              <img 
                alt="Logo" 
                className="h-12 w-auto object-contain mr-2" 
                src="https://lh3.googleusercontent.com/aida/ADBb0uhVg66fDwC-27F4YPuBINjTkNRs8aeR48OBZfyczTdiZVvgTgY_CnX0CPNdaZPbyMYtkZ8ChT4GIkmBTkxsJJ4ezuMWMaMw7qq7spTB131RfzkyvQIs3l0L4Xh42b2G6pZXtgZ_4dTqfm1SNwVr6DWow9iqcxCS41f3Ql4sR_Nu3dD94ihC-R_7UGHFr3TQPdL16rM8sCiWRL9sQZSfRwwmWFJDUekpo4NN4NJCBfnmr-lHLsbNPZHXKexHcs5y7Si6DFqnkfrQqw"
              />
              <span className="text-2xl font-headline italic text-primary hidden sm:block">AIBMC Dhamma School</span>
            </Link>
            <nav className="hidden md:flex gap-6">
              <Link to="/" className="text-on-surface-variant font-medium hover:text-primary transition-all duration-300">Home</Link>
              <a href="/#curriculum" className="text-on-surface-variant font-medium hover:text-primary transition-all duration-300">Curriculum</a>
              <Link to="/events" className="text-on-surface-variant font-medium hover:text-primary transition-all duration-300">Events</Link>
              <a href="#" className="text-primary border-b-2 border-primary font-bold pb-1 transition-all duration-300">Portal</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:block relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-4 h-4" />
              <input 
                className="bg-surface-container-highest border-none rounded-md pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 w-64" 
                placeholder="Search portal..." 
                type="text" 
              />
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-on-surface-variant hover:text-error hover:bg-error-container rounded-full transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-8 py-12 flex gap-12 w-full flex-1">
        {/* SideNavBar */}
        <aside className="hidden lg:flex flex-col h-fit sticky top-32 w-64 p-4 gap-2 bg-surface-container-low rounded-2xl shrink-0">
          <div className="px-4 py-6 mb-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Flower2 className="text-white w-5 h-5" />
              </div>
              <span className="font-headline text-lg font-bold text-primary">Dhamma School</span>
            </div>
            <p className="text-[10px] text-on-surface-variant font-label tracking-widest uppercase">The Sanctuary Portal</p>
          </div>
          <nav className="flex flex-col gap-1">
            <button onClick={() => setActiveTab('dashboard')} className={`flex flex-1 w-full items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-white text-primary font-bold shadow-sm scale-[1.02]' : 'text-on-surface-variant hover:bg-surface-container hover:scale-[1.02]'}`}>
              <LayoutDashboard className="w-5 h-5" /> Dashboard
            </button>
            <button onClick={() => setActiveTab('students')} className={`flex flex-1 w-full items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'students' ? 'bg-white text-primary font-bold shadow-sm scale-[1.02]' : 'text-on-surface-variant hover:bg-surface-container hover:scale-[1.02]'}`}>
              <Users className="w-5 h-5" /> Students
            </button>
            <button onClick={() => setActiveTab('lessons')} className={`flex flex-1 w-full items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'lessons' ? 'bg-white text-primary font-bold shadow-sm scale-[1.02]' : 'text-on-surface-variant hover:bg-surface-container hover:scale-[1.02]'}`}>
              <BookOpen className="w-5 h-5" /> Lessons
            </button>
            <button onClick={() => setActiveTab('worksheets')} className={`flex flex-1 w-full items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'worksheets' ? 'bg-white text-primary font-bold shadow-sm scale-[1.02]' : 'text-on-surface-variant hover:bg-surface-container hover:scale-[1.02]'}`}>
              <Download className="w-5 h-5" /> Worksheets
            </button>
            <button onClick={() => setActiveTab('audio')} className={`flex flex-1 w-full items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'audio' ? 'bg-white text-primary font-bold shadow-sm scale-[1.02]' : 'text-on-surface-variant hover:bg-surface-container hover:scale-[1.02]'}`}>
              <Music className="w-5 h-5" /> Audio Library
            </button>
            <button onClick={() => setActiveTab('announcements')} className={`flex flex-1 w-full items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'announcements' ? 'bg-white text-primary font-bold shadow-sm scale-[1.02]' : 'text-on-surface-variant hover:bg-surface-container hover:scale-[1.02]'}`}>
              <Megaphone className="w-5 h-5" /> Announcements
            </button>
          </nav>
          <div className="mt-8 pt-8 border-t border-outline-variant/20 flex flex-col gap-1">
            <a className="flex items-center gap-3 px-4 py-2 text-on-surface-variant hover:bg-surface-container rounded-xl text-sm" href="#">
              <Settings className="w-4 h-4" /> Settings
            </a>
            <a className="flex items-center gap-3 px-4 py-2 text-on-surface-variant hover:bg-surface-container rounded-xl text-sm" href="#">
              <HelpCircle className="w-4 h-4" /> Support
            </a>
          </div>
          <button className="mt-12 w-full bg-primary text-on-primary rounded-full py-3 font-bold text-sm hover:opacity-90 transition-all hover:scale-105 shadow-md">
            Join Reflection
          </button>
        </aside>

        {/* Dynamic Content Canvas */}
        <div className="flex-1 w-full min-w-0">
          {renderContent()}
        </div>
      </main>

      <footer className="bg-surface-container py-12 px-8 mt-auto flex flex-col items-center justify-center space-y-6 text-center w-full">
        <div className="font-headline text-sm italic text-primary">AIBMC Dhamma School</div>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          <a className="text-on-surface-variant font-label text-xs uppercase tracking-widest hover:text-primary transition-colors" href="#">Contact Us</a>
          <a className="text-on-surface-variant font-label text-xs uppercase tracking-widest hover:text-primary transition-colors" href="#">Privacy Sanctuary</a>
          <a className="text-on-surface-variant font-label text-xs uppercase tracking-widest hover:text-primary transition-colors" href="#">Temple Map</a>
          <a className="text-on-surface-variant font-label text-xs uppercase tracking-widest hover:text-primary transition-colors" href="#">Dhamma Resources</a>
        </div>
        <p className="text-[10px] text-on-surface-variant/60 font-label tracking-tighter uppercase mt-8">
          © 2024 AIBMC Dhamma School. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
};

export default TeacherDashboard;
