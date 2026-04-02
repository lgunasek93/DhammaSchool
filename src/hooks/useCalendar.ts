import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';

export interface CalendarEvent {
  id: string;
  title: string;
  description: string | null;
  start_time: string;
  end_time: string;
  created_by: string;
}

export const useCalendar = () => {
  const { profile } = useAuth();
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('calendar_events')
        .select('*')
        .order('start_time', { ascending: true });
        
      if (error) throw error;
      setEvents(data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const addEvent = async (event: Omit<CalendarEvent, 'id' | 'created_by'>) => {
    if (profile?.role !== 'teacher') throw new Error("Unauthorized");
    try {
      const { error } = await supabase.from('calendar_events').insert({
        ...event,
        created_by: profile.id
      });
      if (error) throw error;
      await fetchEvents();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const deleteEvent = async (id: string) => {
    if (profile?.role !== 'teacher') throw new Error("Unauthorized");
    try {
      const { error } = await supabase.from('calendar_events').delete().eq('id', id);
      if (error) throw error;
      setEvents(events.filter(e => e.id !== id));
    } catch (err: any) {
      setError(err.message);
    }
  };

  return { events, loading, error, fetchEvents, addEvent, deleteEvent };
};
