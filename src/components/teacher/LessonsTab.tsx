import React, { useState, useEffect } from 'react';
import { BookOpen, UploadCloud, Trash2, Loader2, Download } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export const LessonsTab: React.FC = () => {
  const [lessons, setLessons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [gradeLevels, setGradeLevels] = useState<string[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchLessons = async () => {
    try {
      const { data, error } = await supabase
        .from('lessons')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setLessons(data || []);
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLessons();
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    if (gradeLevels.length === 0) {
      setError("Please select at least one grade level.");
      return;
    }

    setUploading(true);
    setError(null);
    try {
      let file_url = null;
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `teacher_lessons/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('lessons')
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from('lessons')
          .getPublicUrl(filePath);
          
        file_url = publicUrlData.publicUrl;
      }

      const { error: dbError } = await supabase.from('lessons').insert({
        title,
        description,
        grade_level: gradeLevels.join(', '),
        file_url,
      });

      if (dbError) throw dbError;

      setTitle('');
      setDescription('');
      setGradeLevels([]);
      setFile(null);
      fetchLessons();
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string, fileUrl: string) => {
    if (!window.confirm('Delete this lesson?')) return;
    try {
      const { error: dbError } = await supabase.from('lessons').delete().eq('id', id);
      if (dbError) throw dbError;
      
      fetchLessons();
    } catch (err: any) {
      console.error(err);
      alert('Error deleting lesson');
    }
  };

  return (
    <div className="flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <section className="flex flex-col gap-2">
        <h1 className="font-headline text-4xl tracking-tight text-on-surface">Manage Lessons</h1>
        <p className="text-on-surface-variant max-w-2xl leading-relaxed">
          Create and organize lesson plans, notes, and curriculum materials.
        </p>
      </section>

      {error && <div className="text-error bg-error-container p-4 rounded-xl">{error}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 border border-outline-variant/30 bg-surface-container-lowest rounded-2xl p-6 h-fit sticky top-32">
          <h2 className="font-headline font-bold text-lg mb-6">Create New Lesson</h2>
          <form className="flex flex-col gap-4" onSubmit={handleUpload}>
            <div>
              <label className="block text-sm font-bold text-on-surface-variant mb-1">Lesson Title</label>
              <input required value={title} onChange={e => setTitle(e.target.value)} type="text" className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 border-none outline-none" placeholder="e.g. Intro to Meditation" />
            </div>
            <div>
              <label className="block text-sm font-bold text-on-surface-variant mb-2">Grade Levels</label>
              <div className="flex flex-wrap gap-2">
                {['Level 1: Foundations', 'Level 2: Awareness', 'Level 3: Middle Path', 'All Levels'].map((grade) => (
                  <button 
                    type="button"
                    key={grade}
                    onClick={() => {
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
                        if (SPECIFIC_GRADES.every(g => newGrades.includes(g))) {
                          newGrades.push('All Levels');
                        }
                      }
                      setGradeLevels(newGrades);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                      gradeLevels.includes(grade) 
                        ? 'bg-primary-container text-on-primary-container border-primary/30 shadow-sm' 
                        : 'bg-surface-container-low text-on-surface-variant border-transparent hover:border-primary/40'
                    }`}
                  >
                    {gradeLevels.includes(grade) ? '✓ ' + grade : grade}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-on-surface-variant mb-1">Description</label>
              <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 border-none outline-none resize-none h-24" placeholder="Lesson summary..." />
            </div>
            <div>
              <label className="block text-sm font-bold text-on-surface-variant mb-1">Attachment (Optional PDF/Doc)</label>
              <input accept=".pdf,.doc,.docx" onChange={e => setFile(e.target.files?.[0] || null)} type="file" className="w-full file:bg-surface-container-highest file:border-none file:rounded-xl file:px-4 file:py-2 file:text-sm file:font-semibold file:text-primary file:cursor-pointer cursor-pointer text-sm" />
            </div>
            <button disabled={uploading} type="submit" className="mt-4 bg-primary text-on-primary py-3 rounded-xl font-bold flex justify-center items-center gap-2 hover:opacity-90 disabled:opacity-50">
              {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><UploadCloud className="w-4 h-4" /> Save Lesson</>}
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-4">
          <h2 className="font-headline font-bold text-lg mb-2">Lesson Plans</h2>
          {loading ? (
            <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 text-primary animate-spin" /></div>
          ) : lessons.length === 0 ? (
            <div className="p-8 text-center text-on-surface-variant bg-surface-container-lowest rounded-2xl border border-outline-variant/30">
              No lessons created yet.
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {lessons.map(lesson => (
                <div key={lesson.id} className="bg-surface-container-lowest border border-outline-variant/30 p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-start">
                  <div className="w-12 h-12 bg-primary-container text-on-primary-container rounded-xl flex items-center justify-center shrink-0">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div className="flex-1 flex flex-col gap-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-on-surface text-lg">{lesson.title}</h3>
                        <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">{lesson.grade_level}</span>
                      </div>
                      <button onClick={() => handleDelete(lesson.id, lesson.file_url)} className="p-2 bg-error-container/50 text-error rounded-xl hover:opacity-80 transition-opacity" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    {lesson.description && <p className="text-on-surface-variant mt-2">{lesson.description}</p>}
                    <div className="text-xs text-on-surface-variant/60 flex items-center gap-2 mt-4">
                      <span>Created {new Date(lesson.created_at).toLocaleDateString()}</span>
                      {lesson.file_url && (
                        <>
                          <span>•</span>
                          <a href={lesson.file_url} target="_blank" rel="noreferrer" className="text-primary font-bold inline-flex items-center gap-1 hover:underline">
                            <Download className="w-3 h-3" /> Download Attachment
                          </a>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
