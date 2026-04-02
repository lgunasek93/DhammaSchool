import React, { useState, useContext } from 'react';
import { supabase } from '../../lib/supabase';
import { AuthContext } from '../../contexts/AuthContext';
import { Loader2, UserPlus, CheckCircle, Trash2 } from 'lucide-react';

interface Props {
  onComplete: () => void;
}

export const ParentOnboarding: React.FC<Props> = ({ onComplete }) => {
  const { profile } = useContext(AuthContext);
  const [studentName, setStudentName] = useState('');
  const [gradeLevel, setGradeLevel] = useState('Level 1: Foundations');
  const [addedStudents, setAddedStudents] = useState<any[]>([]);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddChild = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !profile) return;
    setIsAdding(true);

    try {
      const { data, error } = await supabase.from('students').insert({
        parent_id: profile.id,
        student_name: studentName,
        grade_level: gradeLevel
      }).select();

      if (error) throw error;
      
      if (data && data.length > 0) {
        setAddedStudents([...addedStudents, data[0]]);
      }
      
      setStudentName('');
      setGradeLevel('Level 1: Foundations');
    } catch (err: any) {
      console.error(err);
      alert('Error adding child: ' + err.message);
    } finally {
      setIsAdding(false);
    }
  };

  const handleRemoveChild = async (id: string) => {
    try {
      const { error } = await supabase.from('students').delete().eq('id', id);
      if (error) throw error;
      setAddedStudents(addedStudents.filter(s => s.id !== id));
    } catch (err: any) {
      console.error(err);
      alert('Error removing child: ' + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-8 font-body">
      <div className="max-w-2xl w-full bg-white rounded-3xl p-12 shadow-sm border border-outline-variant/10 text-center animate-in fade-in zoom-in-95 duration-500">
        <div className="w-20 h-20 bg-primary-fixed text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
          <UserPlus className="w-10 h-10" />
        </div>
        <h1 className="font-headline text-4xl text-on-surface mb-2 font-bold tracking-tight">Welcome to The Sanctuary</h1>
        <p className="text-on-surface-variant mb-12 max-w-lg mx-auto">
          Before accessing the dashboard, please register your children. You can add as many as needed and update this roster at any time.
        </p>

        <form onSubmit={handleAddChild} className="bg-surface-container-low p-6 rounded-2xl flex flex-col gap-4 text-left border border-outline-variant/30 relative">
          <h2 className="font-bold text-on-surface text-lg">Add a Child</h2>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Student's Full Name</label>
            <input 
              required
              type="text" 
              value={studentName}
              onChange={e => setStudentName(e.target.value)}
              className="w-full px-4 py-3 bg-white text-sm border-none focus:ring-2 focus:ring-primary/20 rounded-xl outline-none"
              placeholder="e.g. Saman Kumara"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Appointed Grade Level</label>
            <select 
              value={gradeLevel}
              onChange={e => setGradeLevel(e.target.value)}
              className="w-full px-4 py-3 bg-white text-sm border-none focus:ring-2 focus:ring-primary/20 rounded-xl outline-none"
            >
              <option>Level 1: Foundations</option>
              <option>Level 2: Awareness</option>
              <option>Level 3: Middle Path</option>
            </select>
          </div>
          <button 
            type="submit" 
            disabled={isAdding}
            className="mt-2 w-full py-3 bg-primary text-on-primary rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50"
          >
            {isAdding ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Register Child'}
          </button>
        </form>

        {addedStudents.length > 0 && (
          <div className="mt-8 flex flex-col gap-3">
            <h3 className="font-bold text-sm text-on-surface-variant uppercase tracking-widest text-left">Your Registered Children</h3>
            {addedStudents.map(student => (
              <div key={student.id} className="flex justify-between items-center p-4 bg-tertiary-container/30 border border-tertiary/20 rounded-xl text-left">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-tertiary" />
                  <div>
                    <h4 className="font-bold text-on-tertiary-container text-sm">{student.student_name}</h4>
                    <p className="text-xs text-on-surface-variant font-medium">{student.grade_level}</p>
                  </div>
                </div>
                <button 
                  onClick={() => handleRemoveChild(student.id)}
                  className="p-2 text-error hover:bg-error-container rounded-lg transition-colors"
                  title="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 pt-8 border-t border-outline-variant/10">
          <button 
            onClick={onComplete}
            disabled={addedStudents.length === 0}
            className="w-full py-4 text-sm bg-on-surface text-surface rounded-full font-bold flex items-center justify-center hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest"
          >
            Continue to Dashboard
          </button>
          {addedStudents.length === 0 && <p className="text-xs text-error mt-3">Please add at least one child to continue.</p>}
        </div>
      </div>
    </div>
  );
};
