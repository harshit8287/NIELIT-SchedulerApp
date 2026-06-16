import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Room, Batch, Faculty, Intern, Course, ScheduleEntry, ScheduleConflict } from '@/types/scheduling';
import { mockRooms, mockBatches, mockFaculty, mockCourses, mockScheduleEntries, mockConflicts } from '@/data/mockData';


interface ScheduleContextType {
  rooms: Room[];
  batches: Batch[];
  faculty: Faculty[];
  interns: Intern[];
  courses: Course[];
  scheduleEntries: ScheduleEntry[];
  conflicts: ScheduleConflict[];
  
  // Room CRUD
  addRoom: (room: Omit<Room, 'id'>) => void;
  updateRoom: (id: string, room: Partial<Room>) => void;
  deleteRoom: (id: string) => void;
  
  // Batch CRUD
  addBatch: (batch: Omit<Batch, 'id'>) => void;
  updateBatch: (id: string, batch: Partial<Batch>) => void;
  deleteBatch: (id: string) => void;
  
  // Faculty CRUD
  addFaculty: (faculty: Omit<Faculty, 'id'>) => void;
  updateFaculty: (id: string, faculty: Partial<Faculty>) => void;
  deleteFaculty: (id: string) => void;

  // Intern CRUD
  addIntern: (intern: Omit<Intern, 'id'>) => void;
  updateIntern: (id: string, intern: Partial<Intern>) => void;
  deleteIntern: (id: string) => void;

  
  // Course CRUD
  addCourse: (course: Omit<Course, 'id'>) => void;
  updateCourse: (id: string, course: Partial<Course>) => void;
  deleteCourse: (id: string) => void;
  
  // Schedule Entry CRUD
  addScheduleEntry: (entry: Omit<ScheduleEntry, 'id' | 'hasConflict' | 'conflictReason'>) => void;
  updateScheduleEntry: (id: string, entry: Partial<ScheduleEntry>) => void;
  deleteScheduleEntry: (id: string) => void;
  
  // Utility
  checkConflicts: () => void;
}

const ScheduleContext = createContext<ScheduleContextType | undefined>(undefined);

export function ScheduleProvider({ children }: { children: ReactNode }) {
  const [rooms, setRooms] = useState<Room[]>(mockRooms);
  const [batches, setBatches] = useState<Batch[]>(mockBatches);
  const [faculty, setFaculty] = useState<Faculty[]>(mockFaculty);
  const [interns, setInterns] = useState<Intern[]>([]);
  const [courses, setCourses] = useState<Course[]>(mockCourses);
  const [scheduleEntries, setScheduleEntries] = useState<ScheduleEntry[]>(mockScheduleEntries);
  const [conflicts, setConflicts] = useState<ScheduleConflict[]>(mockConflicts);


  const generateId = () => Math.random().toString(36).substr(2, 9);

  // Room CRUD
  const addRoom = (room: Omit<Room, 'id'>) => {
    setRooms(prev => [...prev, { ...room, id: generateId() }]);
  };

  const updateRoom = (id: string, room: Partial<Room>) => {
    setRooms(prev => prev.map(r => r.id === id ? { ...r, ...room } : r));
  };

  const deleteRoom = (id: string) => {
    setRooms(prev => prev.filter(r => r.id !== id));
  };

  // Batch CRUD
  const addBatch = (batch: Omit<Batch, 'id'>) => {
    setBatches(prev => [...prev, { ...batch, id: generateId() }]);
  };

  const updateBatch = (id: string, batch: Partial<Batch>) => {
    setBatches(prev => prev.map(b => b.id === id ? { ...b, ...batch } : b));
  };

  const deleteBatch = (id: string) => {
    setBatches(prev => prev.filter(b => b.id !== id));
  };

  // Faculty CRUD
  const addFaculty = (facultyMember: Omit<Faculty, 'id'>) => {
    setFaculty(prev => [...prev, { ...facultyMember, id: generateId() }]);
  };

  const updateFaculty = (id: string, facultyMember: Partial<Faculty>) => {
    setFaculty(prev => prev.map(f => f.id === id ? { ...f, ...facultyMember } : f));
  };

  const deleteFaculty = (id: string) => {
    setFaculty(prev => prev.filter(f => f.id !== id));
  };

  // Intern CRUD
  const addIntern = (intern: Omit<Intern, 'id'>) => {
    setInterns(prev => [...prev, { ...intern, id: generateId() }]);
  };

  const updateIntern = (id: string, intern: Partial<Intern>) => {
    setInterns(prev => prev.map(i => i.id === id ? { ...i, ...intern } : i));
  };

  const deleteIntern = (id: string) => {
    setInterns(prev => prev.filter(i => i.id !== id));
  };


  // Course CRUD
  const addCourse = (course: Omit<Course, 'id'>) => {
    setCourses(prev => [...prev, { ...course, id: generateId() }]);
  };

  const updateCourse = (id: string, course: Partial<Course>) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, ...course } : c));
  };

  const deleteCourse = (id: string) => {
    setCourses(prev => prev.filter(c => c.id !== id));
  };

  // Schedule Entry CRUD with conflict detection
  const addScheduleEntry = (entry: Omit<ScheduleEntry, 'id' | 'hasConflict' | 'conflictReason'>) => {
    const newEntry: ScheduleEntry = {
      ...entry,
      id: generateId(),
      hasConflict: false,
    };
    
    // Check for conflicts
    const conflictInfo = detectConflict(newEntry, scheduleEntries);
    newEntry.hasConflict = conflictInfo.hasConflict;
    newEntry.conflictReason = conflictInfo.reason;
    
    setScheduleEntries(prev => [...prev, newEntry]);
    
    if (conflictInfo.hasConflict && conflictInfo.conflict) {
      setConflicts(prev => [...prev, conflictInfo.conflict!]);
    }
  };

  const updateScheduleEntry = (id: string, entry: Partial<ScheduleEntry>) => {
    setScheduleEntries(prev => {
      const next = prev.map(e => e.id === id ? { ...e, ...entry } : e);
      // Recompute conflicts across all entries
      const { entries: revalidated, conflicts: newConflicts } = recomputeConflicts(next);
      setConflicts(newConflicts);
      return revalidated;
    });
  };

  const deleteScheduleEntry = (id: string) => {
    setScheduleEntries(prev => {
      const next = prev.filter(e => e.id !== id);
      const { entries: revalidated, conflicts: newConflicts } = recomputeConflicts(next);
      setConflicts(newConflicts);
      return revalidated;
    });
  };

  // Pure recompute helper — checks all pairs across the full schedule
  const recomputeConflicts = (entries: ScheduleEntry[]) => {
    const updated = entries.map(e => ({ ...e, hasConflict: false, conflictReason: undefined as string | undefined }));
    const newConflicts: ScheduleConflict[] = [];
    for (let i = 0; i < updated.length; i++) {
      for (let j = i + 1; j < updated.length; j++) {
        const a = updated[i];
        const b = updated[j];
        if (a.date === b.date && a.timeSlot === b.timeSlot) {
          if (a.room === b.room) {
            updated[i].hasConflict = true; updated[j].hasConflict = true;
            updated[i].conflictReason = `Room ${a.room} double-booked`;
            updated[j].conflictReason = `Room ${b.room} double-booked`;
            newConflicts.push({
              id: generateId(), type: 'room_overlap', severity: 'error',
              message: `Room ${a.room} is double-booked on ${a.date} at ${a.timeSlot}`,
              affectedEntries: [a.id, b.id],
              suggestion: 'Choose a different room or time slot',
            });
          }
          if (a.faculty === b.faculty) {
            updated[i].hasConflict = true; updated[j].hasConflict = true;
            updated[i].conflictReason = `${a.faculty} double-booked`;
            updated[j].conflictReason = `${b.faculty} double-booked`;
            newConflicts.push({
              id: generateId(), type: 'faculty_overlap', severity: 'error',
              message: `${a.faculty} is double-booked on ${a.date} at ${a.timeSlot}`,
              affectedEntries: [a.id, b.id],
              suggestion: 'Assign different faculty or change the time slot',
            });
          }
          if (a.batchCode === b.batchCode) {
            updated[i].hasConflict = true; updated[j].hasConflict = true;
            updated[i].conflictReason = `Batch ${a.batchCode} double-booked`;
            updated[j].conflictReason = `Batch ${b.batchCode} double-booked`;
            newConflicts.push({
              id: generateId(), type: 'batch_overlap', severity: 'error',
              message: `Batch ${a.batchCode} is double-booked on ${a.date} at ${a.timeSlot}`,
              affectedEntries: [a.id, b.id],
              suggestion: 'Reschedule one of these sessions',
            });
          }
        }
      }
    }
    return { entries: updated, conflicts: newConflicts };
  };

  // Conflict detection
  const detectConflict = (
    newEntry: ScheduleEntry, 
    existingEntries: ScheduleEntry[]
  ): { hasConflict: boolean; reason?: string; conflict?: ScheduleConflict } => {
    for (const entry of existingEntries) {
      if (entry.date === newEntry.date && entry.timeSlot === newEntry.timeSlot) {
        // Room conflict
        if (entry.room === newEntry.room) {
          return {
            hasConflict: true,
            reason: `Room ${newEntry.room} is already booked at this time`,
            conflict: {
              id: generateId(),
              type: 'room_overlap',
              severity: 'error',
              message: `Room ${newEntry.room} is double-booked on ${newEntry.date} at ${newEntry.timeSlot}`,
              affectedEntries: [entry.id, newEntry.id],
              suggestion: 'Choose a different room or time slot'
            }
          };
        }
        
        // Faculty conflict
        if (entry.faculty === newEntry.faculty) {
          return {
            hasConflict: true,
            reason: `${newEntry.faculty} is already assigned at this time`,
            conflict: {
              id: generateId(),
              type: 'faculty_overlap',
              severity: 'error',
              message: `${newEntry.faculty} is double-booked on ${newEntry.date} at ${newEntry.timeSlot}`,
              affectedEntries: [entry.id, newEntry.id],
              suggestion: 'Assign a different faculty or change the time slot'
            }
          };
        }
        
        // Batch conflict
        if (entry.batchCode === newEntry.batchCode) {
          return {
            hasConflict: true,
            reason: `Batch ${newEntry.batchCode} already has a class at this time`,
            conflict: {
              id: generateId(),
              type: 'batch_overlap',
              severity: 'error',
              message: `Batch ${newEntry.batchCode} is double-booked on ${newEntry.date} at ${newEntry.timeSlot}`,
              affectedEntries: [entry.id, newEntry.id],
              suggestion: 'Schedule this class at a different time'
            }
          };
        }
      }
    }
    
    return { hasConflict: false };
  };

  const checkConflicts = () => {
    setScheduleEntries(prev => {
      const { entries, conflicts: newConflicts } = recomputeConflicts(prev);
      setConflicts(newConflicts);
      return entries;
    });
  };

  return (
    <ScheduleContext.Provider value={{
      rooms,
      batches,
      faculty,
      interns,
      courses,
      scheduleEntries,
      conflicts,
      addRoom,
      updateRoom,
      deleteRoom,
      addBatch,
      updateBatch,
      deleteBatch,
      addFaculty,
      updateFaculty,
      deleteFaculty,
      addIntern,
      updateIntern,
      deleteIntern,

      addCourse,
      updateCourse,
      deleteCourse,
      addScheduleEntry,
      updateScheduleEntry,
      deleteScheduleEntry,
      checkConflicts,
    }}>
      {children}
    </ScheduleContext.Provider>
  );
}

export function useSchedule() {
  const context = useContext(ScheduleContext);
  if (context === undefined) {
    throw new Error('useSchedule must be used within a ScheduleProvider');
  }
  return context;
}
