import React, { useState, useEffect } from 'react';
import { UploadCloud, Star, Send, Bell, ChevronRight, FileText, MoreVertical, Loader2, BookOpen } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Props {
  profile: any;
}

export const DashboardTab: React.FC<Props> = ({ profile }) => {
  const [recentWorksheets, setRecentWorksheets] = useState<any[]>([]);
  const [recentLessons, setRecentLessons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [gradeLevels, setGradeLevels] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [announcementMsg, setAnnouncementMsg] = useState('');
  const [isSending, setIsSending] = useState(false);

  const fetchRecent = async () => {
    try {
      const [wsResponse, lessonsResponse] = await Promise.all([
        supabase.from('worksheets').select('*').order('created_at', { ascending: false }).limit(5),
        supabase.from('lessons').select('*').order('created_at', { ascending: false }).limit(5)
      ]);
      setRecentWorksheets(wsResponse.data || []);
      setRecentLessons(lessonsResponse.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecent();
  }, []);

  const toggleGrade = (grade: string) => {
    const SPECIFIC_GRADES = ['Level 1: Foundations', 'Level 2: Awareness', 'Level 3: Middle Path'];
    
    if (grade === 'All Levels') {
      if (gradeLevels.includes('All Levels')) {
        setGradeLevels([]);
      } else {
        setGradeLevels([...SPECIFIC_GRADES, 'All Levels']);
      }
      return;
    }

    let newGrades;
    if (gradeLevels.includes(grade)) {
      newGrades = gradeLevels.filter(g => g !== grade && g !== 'All Levels');
    } else {
      newGrades = [...gradeLevels, grade];
      const hasAllSpecific = SPECIFIC_GRADES.every(g => newGrades.includes(g));
      if (hasAllSpecific && !newGrades.includes('All Levels')) {
        newGrades.push('All Levels');
      }
    }
    setGradeLevels(newGrades);
  };

  const handleQuickUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (gradeLevels.length === 0) {
      alert("Please select at least one grade level.");
      return;
    }

    setIsUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `teacher_worksheets/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('worksheets')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from('worksheets')
        .getPublicUrl(filePath);

      const { error: dbError } = await supabase.from('worksheets').insert({
        title: file.name.replace(/\.[^/.]+$/, ""),
        description: '',
        file_url: publicUrlData.publicUrl,
        grade_level: gradeLevels.join(', '),
      });

      if (dbError) throw dbError;

      fetchRecent();
      setGradeLevels([]);
    } catch (err: any) {
      console.error(err);
      alert('Upload failed: ' + err.message);
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleSendAnnouncement = async () => {
    if (!announcementMsg.trim() || !profile) return;
    setIsSending(true);
    try {
      const { error } = await supabase.from('announcements').insert({
        message: announcementMsg,
        created_by: profile.id
      });
      if (error) throw error;
      setAnnouncementMsg('');
      alert('Announcement pushed to all parents successfully!');
    } catch (err: any) {
      console.error(err);
      alert('Error sending announcement: ' + err.message);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <section className="flex flex-col gap-2">
        <h1 className="font-headline text-4xl tracking-tight text-on-surface">
          Welcome, {profile?.full_name || 'Teacher'}
        </h1>
        <p className="text-on-surface-variant max-w-2xl leading-relaxed">
          Prepare your materials for the upcoming session on Mindfulness and Compassion. Your digital sanctuary for class management and student connection.
        </p>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Quick Upload Area */}
        <div className="xl:col-span-7 bg-surface-container-low rounded-2xl p-8 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-xl text-primary font-bold">Quick Upload</h2>
            <span className="text-[10px] font-bold font-label uppercase tracking-widest text-on-surface-variant bg-surface-container-highest px-3 py-1 rounded-full">PDF Only</span>
          </div>
          <div className="group relative border-2 border-dashed border-outline-variant/30 rounded-2xl p-12 flex flex-col items-center justify-center text-center gap-4 bg-white transition-all hover:bg-surface-container-low hover:border-primary/40 cursor-pointer">
            <div className="w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center text-primary transition-transform group-hover:scale-110">
              {isUploading ? <Loader2 className="w-8 h-8 animate-spin" /> : <UploadCloud className="w-8 h-8" />}
            </div>
            <div className="space-y-1">
              <p className="font-bold text-on-surface">
                {isUploading ? 'Uploading to database...' : 'Drop worksheets here or click to browse'}
              </p>
              <p className="text-xs text-on-surface-variant">Limit 50MB per file • High-resolution supported</p>
            </div>
            <input 
              className="absolute inset-0 opacity-0 cursor-pointer" 
              title="Upload" 
              type="file" 
              accept=".pdf"
              disabled={isUploading}
              onChange={handleQuickUpload}
            />
          </div>
          <div className="flex gap-4">
            <div className="flex-1 flex flex-col gap-3 p-5 bg-surface rounded-xl border border-outline-variant/10">
              <div className="flex items-center gap-2">
                <Star className="text-secondary w-5 h-5" />
                <span className="text-[10px] font-label font-bold uppercase text-on-surface-variant">Select Applicable Grades</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Level 1: Foundations', 'Level 2: Awareness', 'Level 3: Middle Path', 'All Levels'].map((grade) => (
                  <button 
                    key={grade}
                    onClick={() => toggleGrade(grade)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                      gradeLevels.includes(grade) 
                        ? 'bg-primary-container text-on-primary-container border-primary/30 shadow-sm' 
                        : 'bg-white text-on-surface-variant border-outline-variant/30 hover:border-primary/40'
                    }`}
                  >
                    {gradeLevels.includes(grade) ? '✓ ' + grade : grade}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Announcements Panel */}
        <div className="xl:col-span-5 bg-tertiary-container rounded-2xl p-8 flex flex-col gap-6 shadow-sm relative overflow-hidden">
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-on-tertiary-container/5 rounded-full blur-2xl"></div>
          <div className="flex items-center gap-3">
            <Send className="text-on-tertiary-container w-6 h-6" />
            <h2 className="font-headline text-xl text-on-tertiary-container font-bold">Instant Announcement</h2>
          </div>
          <div className="flex-1 flex flex-col gap-4">
            <textarea 
              title="Announcement"
              value={announcementMsg}
              onChange={(e) => setAnnouncementMsg(e.target.value)}
              className="w-full h-full min-h-[160px] bg-white/40 border-none rounded-xl p-4 text-on-tertiary-container placeholder:text-on-tertiary-container/60 focus:ring-2 focus:ring-on-tertiary-container/20 resize-none font-medium leading-relaxed" 
              placeholder="Type your message to push to all parents and students..."
            ></textarea>
            <button 
              onClick={handleSendAnnouncement}
              disabled={isSending}
              className="bg-on-tertiary-container text-white rounded-full py-4 px-6 font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all hover:translate-y-[-2px] active:translate-y-0 disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {isSending ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                <>
                  Send Push Notification <Bell className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Recent Lessons */}
        <div className="xl:col-span-12 bg-surface-container rounded-2xl p-8 flex flex-col gap-6 overflow-hidden mt-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-xl text-on-surface font-bold">Recently Created Lessons</h2>
            <button className="text-primary font-bold text-sm flex items-center gap-1 hover:underline">
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="text-left border-b border-outline-variant/20">
                  <th className="pb-4 font-label text-xs uppercase tracking-widest text-on-surface-variant font-bold">Lesson Title</th>
                  <th className="pb-4 font-label text-xs uppercase tracking-widest text-on-surface-variant font-bold">Grade Levels</th>
                  <th className="pb-4 font-label text-xs uppercase tracking-widest text-on-surface-variant font-bold">Date Created</th>
                  <th className="pb-4 font-label text-xs uppercase tracking-widest text-on-surface-variant font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center"><Loader2 className="w-6 h-6 animate-spin text-primary mx-auto" /></td>
                  </tr>
                ) : recentLessons.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-on-surface-variant font-medium">No lessons created yet.</td>
                  </tr>
                ) : (
                  recentLessons.map((ls) => (
                    <tr key={ls.id} className="group hover:bg-surface-container-low transition-colors">
                      <td className="py-5 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary-container rounded-lg flex items-center justify-center text-on-primary-container shrink-0">
                            <BookOpen className="w-5 h-5" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-bold text-on-surface line-clamp-1">{ls.title}</span>
                            {ls.description && <span className="text-xs text-on-surface-variant line-clamp-1">{ls.description}</span>}
                          </div>
                        </div>
                      </td>
                      <td className="py-5 text-sm text-on-surface-variant font-bold max-w-[200px] truncate pr-4" title={ls.grade_level || 'All Levels'}>
                        {ls.grade_level || 'All Levels'}
                      </td>
                      <td className="py-5 text-sm text-on-surface-variant whitespace-nowrap pr-4">{new Date(ls.created_at).toLocaleDateString()}</td>
                      <td className="py-5 text-right w-16">
                        <div className="flex justify-end pr-2">
                          <button className="p-2 text-on-surface-variant hover:text-primary transition-colors" title="Options">
                            <MoreVertical className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upload History (Worksheets) */}
        <div className="xl:col-span-12 bg-surface-container rounded-2xl p-8 flex flex-col gap-6 overflow-hidden">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-xl text-on-surface font-bold">Recent Worksheet Uploads</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="text-left border-b border-outline-variant/20">
                  <th className="pb-4 font-label text-xs uppercase tracking-widest text-on-surface-variant font-bold">Worksheet Name</th>
                  <th className="pb-4 font-label text-xs uppercase tracking-widest text-on-surface-variant font-bold">Grade Levels</th>
                  <th className="pb-4 font-label text-xs uppercase tracking-widest text-on-surface-variant font-bold">Date Uploaded</th>
                  <th className="pb-4 font-label text-xs uppercase tracking-widest text-on-surface-variant font-bold text-right">Download</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center"><Loader2 className="w-6 h-6 animate-spin text-primary mx-auto" /></td>
                  </tr>
                ) : recentWorksheets.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-on-surface-variant font-medium">No worksheets have been uploaded yet.</td>
                  </tr>
                ) : (
                  recentWorksheets.map((ws) => (
                    <tr key={ws.id} className="group hover:bg-surface-container-low transition-colors">
                      <td className="py-5 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-surface-container-highest rounded-lg flex items-center justify-center text-primary shrink-0">
                            <FileText className="w-5 h-5" />
                          </div>
                          <span className="font-bold text-on-surface line-clamp-1">{ws.title}</span>
                        </div>
                      </td>
                      <td className="py-5 text-sm text-on-surface-variant font-bold max-w-[200px] truncate pr-4" title={ws.grade_level || 'All Levels'}>
                        {ws.grade_level || 'All Levels'}
                      </td>
                      <td className="py-5 text-sm text-on-surface-variant whitespace-nowrap pr-4">{new Date(ws.created_at).toLocaleDateString()}</td>
                      <td className="py-5 text-right w-16">
                        <div className="flex justify-end pr-2">
                          <a href={ws.file_url} target="_blank" rel="noreferrer" className="p-2 text-on-surface-variant hover:text-primary transition-colors inline-block" title="Download">
                            <MoreVertical className="w-5 h-5" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <section className="w-full bg-tertiary-container/30 rounded-2xl py-12 px-8 text-center mt-8">
        <blockquote className="font-headline text-2xl italic text-on-tertiary-container max-w-3xl mx-auto leading-relaxed">
          "Teach this triple truth to all: A generous heart, kind speech, and a life of service and compassion are the things which renew humanity."
        </blockquote>
        <p className="mt-4 font-label font-bold text-xs uppercase tracking-widest text-on-tertiary-container/60">— Buddha</p>
      </section>
    </div>
  );
};
