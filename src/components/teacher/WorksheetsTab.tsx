import React, { useState, useEffect } from 'react';
import { FileText, UploadCloud, Trash2, Loader2, Download } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export const WorksheetsTab: React.FC = () => {
  const [worksheets, setWorksheets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [gradeLevels, setGradeLevels] = useState<string[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchWorksheets = async () => {
    try {
      const { data, error } = await supabase
        .from('worksheets')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setWorksheets(data || []);
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorksheets();
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title) return;
    if (gradeLevels.length === 0) {
      setError("Please select at least one grade level.");
      return;
    }

    setUploading(true);
    setError(null);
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
        title,
        description,
        file_url: publicUrlData.publicUrl,
        grade_level: gradeLevels.join(', '),
      });

      if (dbError) throw dbError;

      setTitle('');
      setDescription('');
      setGradeLevels([]);
      setFile(null);
      fetchWorksheets();
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string, fileUrl: string) => {
    if (!window.confirm('Delete this worksheet?')) return;
    try {
      // delete from db
      const { error: dbError } = await supabase.from('worksheets').delete().eq('id', id);
      if (dbError) throw dbError;
      
      // Optionally extract path and delete from storage, but we skip for brevity
      fetchWorksheets();
    } catch (err: any) {
      console.error(err);
      alert('Error deleting worksheet');
    }
  };

  return (
    <div className="flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <section className="flex flex-col gap-2">
        <h1 className="font-headline text-4xl tracking-tight text-on-surface">Manage Worksheets</h1>
        <p className="text-on-surface-variant max-w-2xl leading-relaxed">
          Upload and organize PDF worksheets for your students to download and complete.
        </p>
      </section>

      {error && <div className="text-error bg-error-container p-4 rounded-xl">{error}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 border border-outline-variant/30 bg-surface-container-lowest rounded-2xl p-6 h-fit sticky top-32">
          <h2 className="font-headline font-bold text-lg mb-6">Upload New Worksheet</h2>
          <form className="flex flex-col gap-4" onSubmit={handleUpload}>
            <div>
              <label className="block text-sm font-bold text-on-surface-variant mb-1">Title</label>
              <input required value={title} onChange={e => setTitle(e.target.value)} type="text" className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 border-none outline-none" placeholder="e.g. The Five Precepts" />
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
              <label className="block text-sm font-bold text-on-surface-variant mb-1">Description (Optional)</label>
              <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 border-none outline-none resize-none" placeholder="Short directions" />
            </div>
            <div>
              <label className="block text-sm font-bold text-on-surface-variant mb-1">File (PDF)</label>
              <input required accept=".pdf" onChange={e => setFile(e.target.files?.[0] || null)} type="file" className="w-full file:bg-surface-container-highest file:border-none file:rounded-xl file:px-4 file:py-2 file:text-sm file:font-semibold file:text-primary file:cursor-pointer cursor-pointer text-sm" />
            </div>
            <button disabled={uploading} type="submit" className="mt-4 bg-primary text-on-primary py-3 rounded-xl font-bold flex justify-center items-center gap-2 hover:opacity-90 disabled:opacity-50">
              {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><UploadCloud className="w-4 h-4" /> Upload Worksheet</>}
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-4">
          <h2 className="font-headline font-bold text-lg mb-2">Available Worksheets</h2>
          {loading ? (
            <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 text-primary animate-spin" /></div>
          ) : worksheets.length === 0 ? (
            <div className="p-8 text-center text-on-surface-variant bg-surface-container-lowest rounded-2xl border border-outline-variant/30">
              No worksheets uploaded yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {worksheets.map(ws => (
                <div key={ws.id} className="bg-surface-container-lowest border border-outline-variant/30 p-5 rounded-2xl flex flex-col gap-4">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 bg-primary-container text-on-primary-container rounded-lg flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-on-surface">{ws.title}</h3>
                      <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest mt-1">
                        {ws.grade_level || 'All Levels'}
                      </p>
                      <p className="text-xs text-on-surface-variant mt-1">
                        {new Date(ws.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  {ws.description && <p className="text-sm text-on-surface-variant flex-1">{ws.description}</p>}
                  <div className="flex gap-2 mt-auto pt-4 border-t border-outline-variant/10">
                    <a href={ws.file_url} target="_blank" rel="noreferrer" className="flex-1 flex gap-2 justify-center items-center bg-surface-container text-on-surface text-sm font-semibold py-2 rounded-xl hover:bg-surface-container-highest transition-colors">
                      <Download className="w-4 h-4" /> Download
                    </a>
                    <button onClick={() => handleDelete(ws.id, ws.file_url)} className="p-2 bg-error-container text-error rounded-xl hover:opacity-80 transition-opacity" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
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
