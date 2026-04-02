import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  FileText, 
  Download, 
  ArrowLeft, 
  Loader2, 
  CheckCircle, 
  Circle,
  Search,
  Bell,
  ChevronRight
} from 'lucide-react';
import { Link, useLocation, useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const StudentPortal: React.FC = () => {
  const { studentId } = useParams<{ studentId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const passedStudent = (location.state as any)?.student;

  const [student, setStudent] = useState<any>(passedStudent || null);
  const [worksheets, setWorksheets] = useState<any[]>([]);
  const [lessons, setLessons] = useState<any[]>([]);
  const [completionMap, setCompletionMap] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'worksheets' | 'lessons'>('worksheets');

  // Fetch the student if not passed via state
  useEffect(() => {
    const fetchStudent = async () => {
      if (passedStudent) return;
      if (!studentId) return;
      const { data, error } = await supabase
        .from('students')
        .select('*')
        .eq('id', studentId)
        .single();
      if (error) {
        console.error(error);
        return;
      }
      setStudent(data);
    };
    fetchStudent();
  }, [studentId, passedStudent]);

  // Fetch worksheets & lessons for this student's grade level
  useEffect(() => {
    if (!student) return;

    const fetchResources = async () => {
      setLoading(true);
      try {
        // Fetch worksheets that include this student's grade or "All Levels"
        const { data: wsData } = await supabase
          .from('worksheets')
          .select('*')
          .order('created_at', { ascending: false });
        
        const filteredWorksheets = (wsData || []).filter(ws => {
          const gl = ws.grade_level || '';
          return gl.includes(student.grade_level) || gl.includes('All Levels');
        });

        // Fetch lessons that include this student's grade or "All Levels"
        const { data: lessonData } = await supabase
          .from('lessons')
          .select('*')
          .order('created_at', { ascending: false });
        
        const filteredLessons = (lessonData || []).filter(ls => {
          const gl = ls.grade_level || '';
          return gl.includes(student.grade_level) || gl.includes('All Levels');
        });

        // Fetch completion status for this student
        const { data: completionData } = await supabase
          .from('student_worksheets')
          .select('*')
          .eq('student_id', student.id);
        
        const map: Record<string, boolean> = {};
        (completionData || []).forEach((sw: any) => {
          map[sw.worksheet_id] = sw.is_completed;
        });

        setWorksheets(filteredWorksheets);
        setLessons(filteredLessons);
        setCompletionMap(map);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, [student]);

  const toggleCompletion = async (worksheetId: string) => {
    if (!student) return;
    const currentlyComplete = completionMap[worksheetId] || false;

    try {
      if (currentlyComplete) {
        // Mark as incomplete: delete the record
        await supabase
          .from('student_worksheets')
          .delete()
          .eq('student_id', student.id)
          .eq('worksheet_id', worksheetId);
      } else {
        // Mark as complete: upsert the record
        await supabase
          .from('student_worksheets')
          .upsert({
            student_id: student.id,
            worksheet_id: worksheetId,
            is_completed: true,
            completed_at: new Date().toISOString(),
          }, { onConflict: 'student_id,worksheet_id' });
      }
      setCompletionMap(prev => ({ ...prev, [worksheetId]: !currentlyComplete }));
    } catch (err) {
      console.error('Error toggling completion:', err);
    }
  };

  if (!student) {
    return (
      <div className="h-screen bg-surface flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="bg-background text-on-surface font-body min-h-screen flex flex-col">
      {/* Top App Bar */}
      <header className="flex justify-between items-center w-full px-8 h-20 bg-background/80 backdrop-blur-xl sticky top-0 z-30 border-b border-outline-variant/10">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-3 py-2">
            <img 
              alt="Logo" 
              className="h-12 w-auto object-contain" 
              src="https://lh3.googleusercontent.com/aida/ADBb0uhVg66fDwC-27F4YPuBINjTkNRs8aeR48OBZfyczTdiZVvgTgY_CnX0CPNdaZPbyMYtkZ8ChT4GIkmBTkxsJJ4ezuMWMaMw7qq7spTB131RfzkyvQIs3l0L4Xh42b2G6pZXtgZ_4dTqfm1SNwVr6DWow9iqcxCS41f3Ql4sR_Nu3dD94ihC-R_7UGHFr3TQPdL16rM8sCiWRL9sQZSfRwwmWFJDUekpo4NN4NJCBfnmr-lHLsbNPZHXKexHcs5y7Si6DFqnkfrQqw"
            />
          </Link>
          <div className="h-10 w-[1px] bg-outline-variant/30 hidden sm:block"></div>
          <div className="hidden sm:flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center border-2 border-primary-container">
              <span className="font-headline text-lg font-bold text-on-primary-fixed">
                {student.student_name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="text-left">
              <p className="text-[10px] font-bold text-on-surface-variant leading-none uppercase tracking-widest">Student</p>
              <p className="text-sm font-bold text-primary">{student.student_name}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-full transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back to Dashboard</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto w-full px-6 sm:px-12 py-12 flex-1">
        {/* Welcome Banner */}
        <section className="relative mb-12 overflow-hidden rounded-2xl bg-surface-container-low p-8 lg:p-12">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full mb-4 tracking-widest uppercase">{student.grade_level}</span>
            <h1 className="font-headline text-3xl lg:text-4xl text-on-surface font-bold tracking-tight mb-2">
              {student.student_name}'s Learning Portal
            </h1>
            <p className="text-on-surface-variant max-w-xl">
              View assigned worksheets and lesson materials. Track completion by checking off finished worksheets.
            </p>
          </div>
        </section>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8">
          <button 
            onClick={() => setActiveTab('worksheets')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
              activeTab === 'worksheets' 
                ? 'bg-primary text-on-primary shadow-sm' 
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            <FileText className="w-4 h-4" />
            Worksheets ({worksheets.length})
          </button>
          <button 
            onClick={() => setActiveTab('lessons')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
              activeTab === 'lessons' 
                ? 'bg-primary text-on-primary shadow-sm' 
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Lessons ({lessons.length})
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center p-16">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {/* Worksheets Tab */}
            {activeTab === 'worksheets' && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                {worksheets.length === 0 ? (
                  <div className="p-12 text-center bg-surface-container-lowest border border-outline-variant/20 rounded-2xl">
                    <FileText className="w-12 h-12 text-on-surface-variant/30 mx-auto mb-4" />
                    <p className="text-on-surface-variant font-medium">No worksheets assigned to this grade level yet.</p>
                    <p className="text-on-surface-variant/60 text-sm mt-1">Check back once your teacher uploads new materials.</p>
                  </div>
                ) : (
                  worksheets.map(ws => {
                    const isComplete = completionMap[ws.id] || false;
                    return (
                      <motion.div
                        key={ws.id}
                        whileHover={{ x: 4 }}
                        className={`group flex items-center justify-between p-6 bg-white rounded-2xl border transition-all duration-300 ${
                          isComplete 
                            ? 'border-primary/20 bg-primary-container/5' 
                            : 'border-outline-variant/10 hover:border-primary/10 hover:shadow-lg'
                        }`}
                      >
                        <div className="flex items-center gap-5">
                          <button
                            onClick={() => toggleCompletion(ws.id)}
                            className="shrink-0 transition-transform hover:scale-110"
                            title={isComplete ? "Mark as incomplete" : "Mark as complete"}
                          >
                            {isComplete ? (
                              <CheckCircle className="w-7 h-7 text-primary fill-primary/20" />
                            ) : (
                              <Circle className="w-7 h-7 text-on-surface-variant/30 hover:text-primary" />
                            )}
                          </button>
                          <div>
                            <h4 className={`font-bold text-on-surface group-hover:text-primary transition-colors ${isComplete ? 'line-through opacity-60' : ''}`}>
                              {ws.title}
                            </h4>
                            {ws.description && (
                              <p className="text-sm text-on-surface-variant mt-1">{ws.description}</p>
                            )}
                            <div className="flex items-center gap-3 mt-2">
                              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/50">
                                {new Date(ws.created_at).toLocaleDateString()}
                              </span>
                              <span className="text-[10px] font-bold uppercase tracking-widest text-primary/60">
                                {ws.grade_level}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {ws.file_url && (
                            <a 
                              href={ws.file_url} target="_blank" rel="noreferrer"
                              className="bg-surface-container-low hover:bg-surface-container text-on-surface-variant px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-colors"
                            >
                              <Download className="w-4 h-4" />
                              Download
                            </a>
                          )}
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>
            )}

            {/* Lessons Tab */}
            {activeTab === 'lessons' && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                {lessons.length === 0 ? (
                  <div className="p-12 text-center bg-surface-container-lowest border border-outline-variant/20 rounded-2xl">
                    <BookOpen className="w-12 h-12 text-on-surface-variant/30 mx-auto mb-4" />
                    <p className="text-on-surface-variant font-medium">No lessons assigned to this grade level yet.</p>
                    <p className="text-on-surface-variant/60 text-sm mt-1">Check back once your teacher creates new lesson plans.</p>
                  </div>
                ) : (
                  lessons.map(lesson => (
                    <motion.div
                      key={lesson.id}
                      whileHover={{ x: 4 }}
                      className="group flex items-center justify-between p-6 bg-white rounded-2xl border border-outline-variant/10 hover:border-primary/10 hover:shadow-lg transition-all duration-300"
                    >
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                          <BookOpen className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-on-surface group-hover:text-primary transition-colors">{lesson.title}</h4>
                          {lesson.description && (
                            <p className="text-sm text-on-surface-variant mt-1">{lesson.description}</p>
                          )}
                          <div className="flex items-center gap-3 mt-2">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/50">
                              {new Date(lesson.created_at).toLocaleDateString()}
                            </span>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-primary/60">
                              {lesson.grade_level}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {lesson.file_url && (
                          <a 
                            href={lesson.file_url} target="_blank" rel="noreferrer"
                            className="bg-surface-container-low hover:bg-surface-container text-on-surface-variant px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-colors"
                          >
                            <Download className="w-4 h-4" />
                            Download
                          </a>
                        )}
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full mt-auto bg-surface-container flex flex-col md:flex-row justify-between items-center py-12 px-8 border-t border-outline-variant/10">
        <div className="mb-6 md:mb-0">
          <p className="font-headline italic text-primary text-lg mb-2">AIBMC Dhamma School</p>
          <p className="text-[10px] uppercase tracking-widest text-on-surface-variant/60">© 2024 AIBMC Dhamma School. All rights reserved.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          <a className="text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" href="#">Dhamma Resources</a>
          <a className="text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" href="#">School Calendar</a>
          <a className="text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" href="#">Parent Handbook</a>
          <a className="text-xs uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a>
        </div>
      </footer>
    </div>
  );
};

export default StudentPortal;
