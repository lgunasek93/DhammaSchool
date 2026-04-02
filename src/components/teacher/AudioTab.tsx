import React, { useState, useEffect } from 'react';
import { Music, UploadCloud, Trash2, Loader2, PlayCircle } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export const AudioTab: React.FC = () => {
  const [audioItems, setAudioItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchAudio = async () => {
    try {
      const { data, error } = await supabase
        .from('audio_resources')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      setAudioItems(data || []);
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAudio();
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title) return;

    setUploading(true);
    setError(null);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `teacher_audio/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('audio')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from('audio')
        .getPublicUrl(filePath);

      const { error: dbError } = await supabase.from('audio_resources').insert({
        title,
        description,
        file_url: publicUrlData.publicUrl,
      });

      if (dbError) throw dbError;

      setTitle('');
      setDescription('');
      setFile(null);
      fetchAudio();
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string, fileUrl: string) => {
    if (!window.confirm('Delete this audio resource?')) return;
    try {
      const { error: dbError } = await supabase.from('audio_resources').delete().eq('id', id);
      if (dbError) throw dbError;
      fetchAudio();
    } catch (err: any) {
      console.error(err);
      alert('Error deleting audio resource');
    }
  };

  return (
    <div className="flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <section className="flex flex-col gap-2">
        <h1 className="font-headline text-4xl tracking-tight text-on-surface">Audio Library</h1>
        <p className="text-on-surface-variant max-w-2xl leading-relaxed">
          Upload guided meditations, chants, and audio lessons for students.
        </p>
      </section>

      {error && <div className="text-error bg-error-container p-4 rounded-xl">{error}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 border border-outline-variant/30 bg-surface-container-lowest rounded-2xl p-6 h-fit sticky top-32">
          <h2 className="font-headline font-bold text-lg mb-6">Upload New Audio</h2>
          <form className="flex flex-col gap-4" onSubmit={handleUpload}>
            <div>
              <label className="block text-sm font-bold text-on-surface-variant mb-1">Title</label>
              <input required value={title} onChange={e => setTitle(e.target.value)} type="text" className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 border-none outline-none" placeholder="e.g. 5-Minute Morning Chanting" />
            </div>
            <div>
              <label className="block text-sm font-bold text-on-surface-variant mb-1">Description</label>
              <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 border-none outline-none resize-none" placeholder="Short description..." />
            </div>
            <div>
              <label className="block text-sm font-bold text-on-surface-variant mb-1">Audio File (MP3/WAV)</label>
              <input required accept="audio/*" onChange={e => setFile(e.target.files?.[0] || null)} type="file" className="w-full file:bg-surface-container-highest file:border-none file:rounded-xl file:px-4 file:py-2 file:text-sm file:font-semibold file:text-primary file:cursor-pointer cursor-pointer text-sm" />
            </div>
            <button disabled={uploading} type="submit" className="mt-4 bg-tertiary text-on-tertiary py-3 rounded-xl font-bold flex justify-center items-center gap-2 hover:opacity-90 disabled:opacity-50">
              {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><UploadCloud className="w-4 h-4" /> Upload Audio</>}
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-4">
          <h2 className="font-headline font-bold text-lg mb-2">Available Resources</h2>
          {loading ? (
            <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 text-primary animate-spin" /></div>
          ) : audioItems.length === 0 ? (
            <div className="p-8 text-center text-on-surface-variant bg-surface-container-lowest rounded-2xl border border-outline-variant/30">
              No audio resources uploaded yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {audioItems.map(item => (
                <div key={item.id} className="bg-surface-container-lowest border border-outline-variant/30 p-5 rounded-2xl flex flex-col gap-4 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl z-0 transition-transform group-hover:scale-150"></div>
                  <div className="relative z-10 flex gap-4 items-start">
                    <div className="w-12 h-12 bg-surface-container-high text-primary rounded-full flex items-center justify-center shrink-0">
                      <Music className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-on-surface leading-tight">{item.title}</h3>
                      <p className="text-xs text-on-surface-variant mt-1">
                        {new Date(item.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <button onClick={() => handleDelete(item.id, item.file_url)} className="p-2 text-on-surface-variant hover:text-error transition-opacity" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  {item.description && <p className="text-sm text-on-surface-variant relative z-10">{item.description}</p>}
                  
                  <div className="relative z-10 w-full mt-2">
                    <audio controls className="w-full h-10 custom-audio-player">
                      <source src={item.file_url} type="audio/mpeg" />
                      Your browser does not support the audio element.
                    </audio>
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
