import type { Room, Batch, Faculty, Course, ScheduleEntry, ScheduleConflict } from '@/types/scheduling';

export const mockRooms: Room[] = [
  { id: 'r1', name: 'LAB1', type: 'lab', capacity: 45, availabilitySlots: [], reservedBatches: [] },
  { id: 'r2', name: 'LAB2', type: 'lab', capacity: 40, availabilitySlots: [], reservedBatches: [] },
  { id: 'r3', name: 'LAB3', type: 'lab', capacity: 35, availabilitySlots: [], reservedBatches: [] },
  { id: 'r4', name: 'CR101', type: 'classroom', capacity: 60, availabilitySlots: [], reservedBatches: [] },
  { id: 'r5', name: 'CR102', type: 'classroom', capacity: 50, availabilitySlots: [], reservedBatches: [] },
  { id: 'r6', name: 'CR103', type: 'classroom', capacity: 40, availabilitySlots: [], reservedBatches: [] },
];

export const mockBatches: Batch[] = [
  { id: 'b1', batchCode: 'NIELIT-O-JAN26-A', strength: 35, subjects: ['Python', 'Web Development', 'DBMS'] },
  { id: 'b2', batchCode: 'NIELIT-O-JAN26-B', strength: 30, subjects: ['Java', 'Data Structures', 'OS'] },
  { id: 'b3', batchCode: 'NIELIT-A-JAN26-A', strength: 40, subjects: ['Cloud Computing', 'AI/ML', 'Network Security'] },
  { id: 'b4', batchCode: 'NIELIT-B-JAN26-A', strength: 25, subjects: ['Embedded Systems', 'IoT', 'Microprocessors'] },
];

export const mockFaculty: Faculty[] = [
  { id: 'f1', name: 'Dr. Sharma', availabilitySlots: [], assignedBatches: ['NIELIT-O-JAN26-A'], assignedSubjects: ['Python', 'DBMS'] },
  { id: 'f2', name: 'Prof. Gupta', availabilitySlots: [], assignedBatches: ['NIELIT-O-JAN26-B'], assignedSubjects: ['Java', 'Data Structures'] },
  { id: 'f3', name: 'Dr. Verma', availabilitySlots: [], assignedBatches: ['NIELIT-A-JAN26-A'], assignedSubjects: ['Cloud Computing', 'AI/ML'] },
  { id: 'f4', name: 'Prof. Singh', availabilitySlots: [], assignedBatches: ['NIELIT-B-JAN26-A'], assignedSubjects: ['Embedded Systems', 'IoT'] },
  { id: 'f5', name: 'Dr. Kumar', availabilitySlots: [], assignedBatches: ['NIELIT-O-JAN26-A'], assignedSubjects: ['Web Development'] },
  { id: 'f6', name: 'Prof. Patel', availabilitySlots: [], assignedBatches: ['NIELIT-A-JAN26-A'], assignedSubjects: ['Network Security'] },
];

export const mockCourses: Course[] = [
  { id: 'c1', subject: 'Python Programming', moduleType: 'practical', sessions: 20, batchCode: 'NIELIT-O-JAN26-A' },
  { id: 'c2', subject: 'Python Theory', moduleType: 'theory', sessions: 15, batchCode: 'NIELIT-O-JAN26-A' },
  { id: 'c3', subject: 'Web Development', moduleType: 'practical', sessions: 25, batchCode: 'NIELIT-O-JAN26-A' },
  { id: 'c4', subject: 'Java Programming', moduleType: 'practical', sessions: 20, batchCode: 'NIELIT-O-JAN26-B' },
  { id: 'c5', subject: 'Data Structures', moduleType: 'theory', sessions: 18, batchCode: 'NIELIT-O-JAN26-B' },
  { id: 'c6', subject: 'Cloud Computing', moduleType: 'theory', sessions: 15, batchCode: 'NIELIT-A-JAN26-A' },
  { id: 'c7', subject: 'AI/ML Lab', moduleType: 'practical', sessions: 22, batchCode: 'NIELIT-A-JAN26-A' },
];

export const mockScheduleEntries: ScheduleEntry[] = [
  // Monday
  { id: 's1', batchCode: 'NIELIT-O-JAN26-A', subject: 'Python Programming', faculty: 'Dr. Sharma', room: 'LAB1', timeSlot: '9:00 - 10:00', date: '2026-01-05', sessionType: 'practical', isFixed: true, hasConflict: false },
  { id: 's2', batchCode: 'NIELIT-O-JAN26-A', subject: 'Python Programming', faculty: 'Dr. Sharma', room: 'LAB1', timeSlot: '10:00 - 11:00', date: '2026-01-05', sessionType: 'practical', isFixed: true, hasConflict: false },
  { id: 's3', batchCode: 'NIELIT-O-JAN26-B', subject: 'Java Programming', faculty: 'Prof. Gupta', room: 'LAB2', timeSlot: '9:00 - 10:00', date: '2026-01-05', sessionType: 'practical', isFixed: false, hasConflict: false },
  { id: 's4', batchCode: 'NIELIT-A-JAN26-A', subject: 'Cloud Computing', faculty: 'Dr. Verma', room: 'CR101', timeSlot: '11:00 - 12:00', date: '2026-01-05', sessionType: 'theory', isFixed: true, hasConflict: false },
  { id: 's5', batchCode: 'NIELIT-B-JAN26-A', subject: 'Embedded Systems', faculty: 'Prof. Singh', room: 'LAB3', timeSlot: '2:00 - 3:00', date: '2026-01-05', sessionType: 'practical', isFixed: false, hasConflict: false },
  
  // Tuesday
  { id: 's6', batchCode: 'NIELIT-O-JAN26-A', subject: 'Python Theory', faculty: 'Dr. Sharma', room: 'CR102', timeSlot: '9:00 - 10:00', date: '2026-01-06', sessionType: 'theory', isFixed: false, hasConflict: false },
  { id: 's7', batchCode: 'NIELIT-O-JAN26-A', subject: 'Web Development', faculty: 'Dr. Kumar', room: 'LAB1', timeSlot: '11:00 - 12:00', date: '2026-01-06', sessionType: 'practical', isFixed: true, hasConflict: false },
  { id: 's8', batchCode: 'NIELIT-O-JAN26-B', subject: 'Data Structures', faculty: 'Prof. Gupta', room: 'CR101', timeSlot: '10:00 - 11:00', date: '2026-01-06', sessionType: 'theory', isFixed: false, hasConflict: false },
  { id: 's9', batchCode: 'NIELIT-A-JAN26-A', subject: 'AI/ML Lab', faculty: 'Dr. Verma', room: 'LAB2', timeSlot: '2:00 - 3:00', date: '2026-01-06', sessionType: 'practical', isFixed: true, hasConflict: false },
  
  // Wednesday with conflict
  { id: 's10', batchCode: 'NIELIT-O-JAN26-A', subject: 'DBMS', faculty: 'Dr. Sharma', room: 'CR103', timeSlot: '9:00 - 10:00', date: '2026-01-07', sessionType: 'theory', isFixed: false, hasConflict: true, conflictReason: 'Faculty Dr. Sharma already assigned to another batch at this time' },
  { id: 's11', batchCode: 'NIELIT-A-JAN26-A', subject: 'Network Security', faculty: 'Prof. Patel', room: 'CR101', timeSlot: '11:00 - 12:00', date: '2026-01-07', sessionType: 'theory', isFixed: true, hasConflict: false },
  
  // Thursday
  { id: 's12', batchCode: 'NIELIT-O-JAN26-A', subject: 'Python Programming', faculty: 'Dr. Sharma', room: 'LAB1', timeSlot: '10:00 - 11:00', date: '2026-01-08', sessionType: 'practical', isFixed: true, hasConflict: false },
  { id: 's13', batchCode: 'NIELIT-O-JAN26-B', subject: 'Java Programming', faculty: 'Prof. Gupta', room: 'LAB2', timeSlot: '9:00 - 10:00', date: '2026-01-08', sessionType: 'practical', isFixed: false, hasConflict: false },
  { id: 's14', batchCode: 'NIELIT-B-JAN26-A', subject: 'IoT Lab', faculty: 'Prof. Singh', room: 'LAB3', timeSlot: '2:00 - 3:00', date: '2026-01-08', sessionType: 'practical', isFixed: true, hasConflict: false },
  
  // Friday
  { id: 's15', batchCode: 'NIELIT-O-JAN26-A', subject: 'Web Development', faculty: 'Dr. Kumar', room: 'LAB1', timeSlot: '9:00 - 10:00', date: '2026-01-09', sessionType: 'practical', isFixed: true, hasConflict: false },
  { id: 's16', batchCode: 'NIELIT-A-JAN26-A', subject: 'Cloud Computing', faculty: 'Dr. Verma', room: 'CR101', timeSlot: '11:00 - 12:00', date: '2026-01-09', sessionType: 'theory', isFixed: false, hasConflict: false },
];

export const mockConflicts: ScheduleConflict[] = [
  {
    id: 'conf1',
    type: 'faculty_overlap',
    severity: 'error',
    message: 'Faculty Dr. Sharma is double-booked on Wednesday 9:00-10:00',
    affectedEntries: ['s10'],
    suggestion: 'Reschedule DBMS class to a different time slot when Dr. Sharma is available'
  },
  {
    id: 'conf2',
    type: 'capacity_insufficient',
    severity: 'warning',
    message: 'Room LAB3 capacity (35) is close to batch NIELIT-A-JAN26-A strength (40)',
    affectedEntries: [],
    suggestion: 'Consider using LAB1 (capacity: 45) for larger batches'
  },
];

export const mockStats = {
  totalBatches: 4,
  totalFaculty: 6,
  totalRooms: 6,
  totalScheduledSessions: 16,
  conflictCount: 2,
  fixedSlots: 9,
  flexibleSlots: 7,
  labUtilization: 78,
  classroomUtilization: 65,
};
