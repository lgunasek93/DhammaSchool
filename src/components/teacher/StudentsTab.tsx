import React, { useState, useEffect } from 'react';
import { Users, CheckCircle, Circle, Loader2, ChevronDown, ChevronUp } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export const StudentsTab: React.FC = () => {
  const [students, setStudents] = useState<any[]>([]);
  const [worksheets, setWorksheets] = useState<any[]>([]);
  const [studentWorksheets, setStudentWorksheets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Fetch students with their parent profile
      const { data: studentsData, error: sErr } = await supabase
        .from('students')
        .select(`
          id, student_name, grade_level,
          profiles (full_name)
        `)
        .order('student_name');
      if (sErr) throw sErr;

      // Fetch all worksheets
      const { data: worksheetsData, error: wErr } = await supabase
        .from('worksheets')
        .select('*');
      if (wErr) throw wErr;

      // Fetch completion records
      const { data: swData, error: swErr } = await supabase
        .from('student_worksheets')
        .select('*');
      if (swErr) throw swErr;

      setStudents(studentsData || []);
      setWorksheets(worksheetsData || []);
      setStudentWorksheets(swData || []);
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleToggleComplete = async (studentId: string, worksheetId: string, currentStatus: boolean) => {
    try {
      const existingRecord = studentWorksheets.find(sw => sw.student_id === studentId && sw.worksheet_id === worksheetId);
      
      let newSw;
      if (existingRecord) {
        // Update
        const { data, error } = await supabase
          .from('student_worksheets')
          .update({ 
            is_completed: !currentStatus, 
            completed_at: !currentStatus ? new Date().toISOString() : null 
          })
          .eq('id', existingRecord.id)
          .select();
        if (error) throw error;
        newSw = data[0];
        setStudentWorksheets(prev => prev.map(sw => sw.id === existingRecord.id ? newSw : sw));
      } else {
        // Insert
        const { data, error } = await supabase
          .from('student_worksheets')
          .insert({
            student_id: studentId,
            worksheet_id: worksheetId,
            is_completed: true,
            completed_at: new Date().toISOString()
          })
          .select();
        if (error) throw error;
        newSw = data[0];
        setStudentWorksheets(prev => [...prev, newSw]);
      }
    } catch (err: any) {
      console.error(err);
      alert('Error updating status');
    }
  };

  if (loading) {
    return <div className="flex justify-center p-20"><Loader2 className="w-8 h-8 text-primary animate-spin" /></div>;
  }

  return (
    <div className="flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <section className="flex flex-col gap-2">
        <h1 className="font-headline text-4xl tracking-tight text-on-surface">Student Progress</h1>
        <p className="text-on-surface-variant max-w-2xl leading-relaxed">
          Track assignments and mark worksheets as complete for each student.
        </p>
      </section>

      {error && <div className="text-error bg-error-container p-4 rounded-xl">{error}</div>}

      <div className="bg-surface-container rounded-2xl p-8 flex flex-col gap-6">
        <div className="flex items-center gap-3 mb-4">
          <Users className="text-primary w-6 h-6" />
          <h2 className="font-headline text-xl text-on-surface font-bold">Class Roster ({students.length})</h2>
        </div>

        {students.length === 0 ? (
          <p className="text-on-surface-variant">No students found.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {students.map(student => {
              const isExpanded = expandedId === student.id;
              
              // Calculate completion percentage
              let completedCount = 0;
              worksheets.forEach(w => {
                const sw = studentWorksheets.find(x => x.student_id === student.id && x.worksheet_id === w.id);
                if (sw?.is_completed) completedCount++;
              });
              const pct = worksheets.length > 0 ? Math.round((completedCount / worksheets.length) * 100) : 0;

              return (
                <div key={student.id} className="bg-white rounded-2xl border border-outline-variant/20 overflow-hidden transition-all">
                  <div 
                    className="p-5 flex items-center justify-between cursor-pointer hover:bg-surface-container-low transition-colors"
                    onClick={() => setExpandedId(isExpanded ? null : student.id)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center font-bold text-lg">
                        {student.student_name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-on-surface text-lg">{student.student_name}</h3>
                        <p className="text-sm text-on-surface-variant">
                          {student.grade_level || 'No Grade'} • Parent: {student.profiles?.full_name || 'Unknown'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="hidden sm:flex flex-col items-end">
                        <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Completion</span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 h-2 bg-surface-container-highest rounded-full overflow-hidden">
                            <div className="h-full bg-primary" style={{ width: `${pct}%` }}></div>
                          </div>
                          <span className="text-sm font-bold text-primary">{pct}%</span>
                        </div>
                      </div>
                      {isExpanded ? <ChevronUp className="w-5 h-5 text-on-surface-variant" /> : <ChevronDown className="w-5 h-5 text-on-surface-variant" />}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="p-6 bg-surface-container-lowest border-t border-outline-variant/10">
                      <h4 className="font-bold text-sm text-on-surface-variant uppercase tracking-widest mb-4">Assigned Worksheets</h4>
                      {worksheets.length === 0 ? (
                        <p className="text-sm text-on-surface-variant">No worksheets available.</p>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {worksheets.map(ws => {
                            const sw = studentWorksheets.find(x => x.student_id === student.id && x.worksheet_id === ws.id);
                            const isCompleted = sw?.is_completed || false;
                            
                            return (
                              <div 
                                key={ws.id} 
                                onClick={() => handleToggleComplete(student.id, ws.id, isCompleted)}
                                className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                                  isCompleted 
                                    ? 'bg-secondary-container/20 border-secondary/30' 
                                    : 'bg-white border-outline-variant/20 hover:border-primary/40 hover:shadow-sm'
                                }`}
                              >
                                <span className={`text-sm font-semibold ${isCompleted ? 'text-secondary line-through opacity-70' : 'text-on-surface'}`}>
                                  {ws.title}
                                </span>
                                {isCompleted ? (
                                  <CheckCircle className="w-5 h-5 text-secondary" />
                                ) : (
                                  <Circle className="w-5 h-5 text-outline-variant" />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
