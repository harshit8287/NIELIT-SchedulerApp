// Core domain types for NIELIT Scheduling System

export interface Room {
  id: string;
  name: string;
  type: 'lab' | 'classroom';
  capacity: number;
  availabilitySlots: TimeSlotAvailability[];
  reservedBatches?: string[];
}

export interface TimeSlotAvailability {
  slot: string;
  date: string;
  isAvailable: boolean;
  occupiedBy?: string;
}

export interface Batch {
  id: string;
  batchCode: string;
  strength: number;
  subjects: string[];
  preferredTiming?: string;
  assignedRoom?: string;
}

export interface Faculty {
  id: string;
  name: string;
  availabilitySlots: TimeSlotAvailability[];
  assignedBatches: string[];
  assignedSubjects: string[];
}

export interface Intern {
  id: string;
  name: string;
  assistsFaculty?: string;
}

export interface Course {
  id: string;
  subject: string;
  moduleType: 'theory' | 'practical';
  sessions: number;
  batchCode: string;
}

export interface ScheduleEntry {
  id: string;
  batchCode: string;
  subject: string;
  faculty: string;
  intern?: string;
  room: string;
  timeSlot: string;
  date: string;
  sessionType: 'theory' | 'practical';
  isFixed: boolean;
  hasConflict: boolean;
  conflictReason?: string;
}


export interface ScheduleConflict {
  id: string;
  type: 'room_overlap' | 'faculty_overlap' | 'batch_overlap' | 'capacity_insufficient' | 'room_type_mismatch' | 'faculty_unavailable' | 'timing_conflict';
  severity: 'error' | 'warning';
  message: string;
  affectedEntries: string[];
  suggestion?: string;
}

export interface ExcelImportResult {
  success: boolean;
  sheetsProcessed: string[];
  batches: Batch[];
  faculty: Faculty[];
  rooms: Room[];
  courses: Course[];
  scheduleEntries: ScheduleEntry[];
  conflicts: ScheduleConflict[];
  errors: ImportError[];
}

export interface ImportError {
  sheet: string;
  row: number;
  column: string;
  message: string;
  severity: 'error' | 'warning';
}

export interface ScheduleFilter {
  batchCode?: string;
  facultyName?: string;
  roomName?: string;
  dateRange?: { start: string; end: string };
  showConflictsOnly?: boolean;
}

export interface TimeSlot {
  id: string;
  label: string;
  startTime: string;
  endTime: string;
}

export const TIME_SLOTS: TimeSlot[] = [
  { id: '1', label: '8:00 - 9:00', startTime: '08:00', endTime: '09:00' },
  { id: '2', label: '9:00 - 10:00', startTime: '09:00', endTime: '10:00' },
  { id: '3', label: '10:00 - 11:00', startTime: '10:00', endTime: '11:00' },
  { id: '4', label: '11:00 - 12:00', startTime: '11:00', endTime: '12:00' },
  { id: '5', label: '12:00 - 1:00', startTime: '12:00', endTime: '13:00' },
  { id: '6', label: '1:00 - 2:00', startTime: '13:00', endTime: '14:00' },
  { id: '7', label: '2:00 - 3:00', startTime: '14:00', endTime: '15:00' },
  { id: '8', label: '3:00 - 4:00', startTime: '15:00', endTime: '16:00' },
  { id: '9', label: '4:00 - 5:00', startTime: '16:00', endTime: '17:00' },
];

export const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
