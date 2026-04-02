import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';

export interface Worksheet {
  id: string;
  title: string;
  description: string | null;
  file_url: string;
}

export interface StudentWorksheetStatus {
  id: string;
  student_id: string;
  worksheet_id: string;
  is_completed: boolean;
}

export const useWorksheets = () => {
  const { profile } = useAuth();
  const [worksheets, setWorksheets] = useState<Worksheet[]>([]);
  const [completionStatuses, setCompletionStatuses] = useState<StudentWorksheetStatus[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWorksheets = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('worksheets')
        .select('*');
        
      if (error) throw error;
      setWorksheets(data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStatusesForStudent = async (studentId: string) => {
    try {
      const { data, error } = await supabase
        .from('student_worksheets')
        .select('*')
        .eq('student_id', studentId);
      if (error) throw error;
      setCompletionStatuses(data || []);
    } catch(err: any){
      setError(err.message);
    }
  };

  const toggleWorksheetCompletion = async (studentId: string, worksheetId: string, currentStatus: boolean) => {
    if (profile?.role !== 'teacher') throw new Error("Unauthorized");
    try {
      const { data, error } = await supabase
        .from('student_worksheets')
        .upsert({ 
          student_id: studentId, 
          worksheet_id: worksheetId, 
          is_completed: !currentStatus 
        }, { onConflict: 'student_id, worksheet_id' })
        .select()
        .single();
        
      if (error) throw error;
      
      // Update local state smoothly
      setCompletionStatuses(prev => {
        const idx = prev.findIndex(s => s.worksheet_id === worksheetId);
        if (idx !== -1) {
          const newArr = [...prev];
          newArr[idx] = data;
          return newArr;
        }
        return [...prev, data];
      });
    } catch (err: any) {
      setError(err.message);
    }
  };

  const checkIsCompleted = (worksheetId: string) => {
    const status = completionStatuses.find(s => s.worksheet_id === worksheetId);
    return status?.is_completed || false;
  };

  return { 
    worksheets, 
    loading, 
    error, 
    fetchWorksheets, 
    fetchStatusesForStudent, 
    toggleWorksheetCompletion,
    checkIsCompleted
  };
};
