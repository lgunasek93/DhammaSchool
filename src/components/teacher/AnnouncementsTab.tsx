import React, { useState, useEffect, useContext } from 'react';
import { Send, Bell, Megaphone, Clock, Loader2 } from 'lucide-react';
import { AuthContext } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

export const AnnouncementsTab: React.FC = () => {
  const { profile } = useContext(AuthContext);
  const [announcementMsg, setAnnouncementMsg] = useState('');
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);

  const fetchAnnouncements = async () => {
    try {
      const { data, error } = await supabase
        .from('announcements')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      setAnnouncements(data || []);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handleSend = async () => {
    if (!announcementMsg.trim() || !profile) return;
    setIsSending(true);
    try {
      const { error } = await supabase.from('announcements').insert({
        message: announcementMsg,
        created_by: profile.id
      });
      if (error) throw error;
      
      setAnnouncementMsg('');
      fetchAnnouncements();
      alert('Announcement pushed to all parents!');
    } catch (err: any) {
      console.error(err);
      alert('Failed to send announcement: ' + err.message);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <section className="flex flex-col gap-2">
        <h1 className="font-headline text-4xl tracking-tight text-on-surface">Announcements</h1>
        <p className="text-on-surface-variant max-w-2xl leading-relaxed">
          Send push notifications and emails to all parents and students.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-tertiary-container rounded-2xl p-8 flex flex-col gap-6 shadow-sm relative overflow-hidden h-fit">
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-on-tertiary-container/5 rounded-full blur-2xl"></div>
          <div className="flex items-center gap-3">
            <Send className="text-on-tertiary-container w-6 h-6" />
            <h2 className="font-headline text-xl text-on-tertiary-container font-bold">New Announcement</h2>
          </div>
          <div className="flex-1 flex flex-col gap-4">
            <textarea 
              value={announcementMsg}
              onChange={(e) => setAnnouncementMsg(e.target.value)}
              className="w-full min-h-[200px] bg-white/40 border-none rounded-xl p-4 text-on-tertiary-container placeholder:text-on-tertiary-container/60 focus:ring-2 focus:ring-on-tertiary-container/20 resize-none font-medium leading-relaxed" 
              placeholder="Type your message to students and parents..."
            ></textarea>
            <button 
              onClick={handleSend}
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

        <div className="bg-surface-container rounded-2xl p-8 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <Megaphone className="text-on-surface-variant w-6 h-6" />
            <h2 className="font-headline text-xl text-on-surface font-bold">Past Announcements</h2>
          </div>
          <div className="flex flex-col gap-4 max-h-[600px] overflow-y-auto pr-2">
            {loading ? (
               <div className="flex justify-center p-8"><Loader2 className="w-8 h-8 text-primary animate-spin" /></div>
            ) : announcements.length === 0 ? (
               <div className="bg-white p-5 rounded-2xl border border-outline-variant/10 text-center text-on-surface-variant">
                 No announcements sent yet.
               </div>
            ) : (
              announcements.map(ann => (
                <div key={ann.id} className="bg-white p-5 rounded-2xl border border-outline-variant/10">
                  <p className="text-on-surface font-medium leading-relaxed mb-3">{ann.message}</p>
                  <div className="flex items-center gap-2 text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                    <Clock className="w-4 h-4" />
                    {new Date(ann.created_at).toLocaleDateString()} at {new Date(ann.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
