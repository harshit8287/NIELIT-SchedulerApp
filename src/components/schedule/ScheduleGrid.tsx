import { useState, useRef } from 'react';
import { cn } from '@/lib/utils';
import { TIME_SLOTS, WEEKDAYS, type ScheduleEntry, type ScheduleFilter } from '@/types/scheduling';
import { useSchedule } from '@/context/ScheduleContext';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScheduleFilters } from './ScheduleFilters';
import * as XLSX from 'xlsx';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';

interface ScheduleGridProps {
  filter?: ScheduleFilter;
}

export function ScheduleGrid({ filter }: ScheduleGridProps) {
  const { scheduleEntries } = useSchedule();
  const [currentWeekStart, setCurrentWeekStart] = useState(new Date('2026-01-05'));
  const [activeFilter, setActiveFilter] = useState<ScheduleFilter>(filter || {});

  const [calendarOpen, setCalendarOpen] = useState(false);

  // Returns the Monday of the week containing the given date
  const getWeekStart = (date: Date): Date => {
    const d = new Date(date);
    const day = d.getDay(); // 0=Sun
    const diff = day === 0 ? -6 : 1 - day; // shift to Monday
    d.setDate(d.getDate() + diff);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  const getEntriesForSlot = (day: string, timeSlot: string): ScheduleEntry[] => {
    const dayIndex = WEEKDAYS.indexOf(day);
    const targetDate = new Date(currentWeekStart);
    targetDate.setDate(targetDate.getDate() + dayIndex);
    const dateStr = targetDate.toISOString().split('T')[0];

    return scheduleEntries.filter(entry => {
      const matchesTime = entry.timeSlot === timeSlot;
      const matchesDate = entry.date === dateStr;
      
      // Apply filters
      if (activeFilter.batchCode && entry.batchCode !== activeFilter.batchCode) return false;
      if (activeFilter.facultyName && entry.faculty !== activeFilter.facultyName) return false;
      if (activeFilter.roomName && entry.room !== activeFilter.roomName) return false;
      if (activeFilter.showConflictsOnly && !entry.hasConflict) return false;
      
      return matchesTime && matchesDate;
    });
  };

  const navigateWeek = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() + (direction === 'next' ? 7 : -7));
    setCurrentWeekStart(newDate);
  };

  const formatWeekRange = () => {
    const endDate = new Date(currentWeekStart);
    endDate.setDate(endDate.getDate() + 5);
    return `${currentWeekStart.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} - ${endDate.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  };

  const exportToExcel = () => {
    // Build a grid: rows = time slots, columns = weekdays
    const header = ['Time', ...WEEKDAYS.map((day, index) => {
      const d = new Date(currentWeekStart);
      d.setDate(d.getDate() + index);
      return `${day} (${d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })})`;
    })];

    const rows = TIME_SLOTS.map((slot) => {
      const row: (string | number)[] = [slot.label];
      WEEKDAYS.forEach((day) => {
        const entries = getEntriesForSlot(day, slot.label);
        row.push(
          entries
            .map((e) => `${e.subject} | ${e.batchCode} | ${e.faculty}${e.intern ? ' & ' + e.intern : ''} | ${e.room}${e.hasConflict ? ' ⚠' : ''}`)
            .join('\n')
        );

      });
      return row;
    });

    // Also include a detailed list sheet
    const details = scheduleEntries
      .filter((entry) => {
        if (activeFilter.batchCode && entry.batchCode !== activeFilter.batchCode) return false;
        if (activeFilter.facultyName && entry.faculty !== activeFilter.facultyName) return false;
        if (activeFilter.roomName && entry.room !== activeFilter.roomName) return false;
        if (activeFilter.showConflictsOnly && !entry.hasConflict) return false;
        return true;
      })
      .map((e) => ({
        Date: e.date,
        TimeSlot: e.timeSlot,
        Subject: e.subject,
        Batch: e.batchCode,
        Faculty: e.faculty,
        Intern: e.intern || '',
        Room: e.room,
        Type: e.sessionType,
        Conflict: e.hasConflict ? e.conflictReason || 'Yes' : '',
      }));


    const wb = XLSX.utils.book_new();
    const wsGrid = XLSX.utils.aoa_to_sheet([header, ...rows]);
    wsGrid['!cols'] = [{ wch: 16 }, ...WEEKDAYS.map(() => ({ wch: 30 }))];
    XLSX.utils.book_append_sheet(wb, wsGrid, 'Weekly Grid');

    const wsList = XLSX.utils.json_to_sheet(details);
    XLSX.utils.book_append_sheet(wb, wsList, 'All Sessions');

    const fileName = `schedule_${currentWeekStart.toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(wb, fileName);
  };


  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Schedule View</h2>
          <p className="text-muted-foreground">Weekly timetable overview</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => navigateWeek('prev')}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="flex items-center gap-2 px-4 py-2 font-medium text-sm"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-muted-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                {formatWeekRange()}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="center">
              <Calendar
                mode="single"
                selected={currentWeekStart}
                onSelect={(date) => {
                  if (date) {
                    setCurrentWeekStart(getWeekStart(date));
                    setCalendarOpen(false);
                  }
                }}
                initialFocus
              />
            </PopoverContent>
          </Popover>
          <Button variant="outline" size="icon" onClick={() => navigateWeek('next')}>
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button variant="default" size="sm" onClick={exportToExcel} className="gap-2">
            <Download className="h-4 w-4" />
            Export to Excel
          </Button>
        </div>
      </div>


      <ScheduleFilters filter={activeFilter} onFilterChange={setActiveFilter} />

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4">
        <span className="text-sm font-medium text-muted-foreground">Legend:</span>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded bg-slot-fixed" />
          <span className="text-xs">Fixed Slot</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded bg-slot-lab" />
          <span className="text-xs">Lab Session</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded bg-slot-classroom" />
          <span className="text-xs">Classroom</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded bg-slot-conflict" />
          <span className="text-xs">Conflict</span>
        </div>
      </div>

      {/* Grid */}
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto scrollbar-thin">
            <div className="min-w-[900px]">
              {/* Header Row */}
              <div className="grid grid-cols-[120px_repeat(6,1fr)] border-b bg-muted/50">
                <div className="p-3 text-center text-sm font-semibold text-muted-foreground">
                  Time
                </div>
                {WEEKDAYS.map((day, index) => {
                  const dayDate = new Date(currentWeekStart);
                  dayDate.setDate(dayDate.getDate() + index);
                  return (
                    <div key={day} className="border-l p-3 text-center">
                      <p className="text-sm font-semibold">{day}</p>
                      <p className="text-xs text-muted-foreground">
                        {dayDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Time Slots */}
              {TIME_SLOTS.map((slot) => (
                <div key={slot.id} className="grid grid-cols-[120px_repeat(6,1fr)] border-b last:border-b-0">
                  <div className="flex items-center justify-center border-r bg-muted/30 p-2 text-sm font-medium text-muted-foreground">
                    {slot.label}
                  </div>
                  {WEEKDAYS.map((day) => {
                    const entries = getEntriesForSlot(day, slot.label);
                    
                    return (
                      <div
                        key={`${day}-${slot.id}`}
                        className="min-h-[80px] border-l p-1"
                      >
                        {entries.map((entry) => (
                          <Tooltip key={entry.id}>
                            <TooltipTrigger asChild>
                              <div
                                className={cn(
                                  "mb-1 cursor-pointer rounded-md p-2 text-xs transition-all hover:scale-[1.02] hover:shadow-md",
                                  entry.hasConflict
                                    ? "schedule-cell-conflict animate-pulse-subtle"
                                    : entry.isFixed
                                    ? "schedule-cell-fixed"
                                    : entry.sessionType === 'practical'
                                    ? "schedule-cell-lab"
                                    : "schedule-cell-classroom"
                                )}
                              >
                                <p className="font-semibold truncate">{entry.subject}</p>
                                <p className="truncate opacity-90">{entry.batchCode.split('-').slice(-2).join('-')}</p>
                                <div className="mt-1 flex items-center justify-between">
                                  <span className="truncate opacity-80">{entry.room}</span>
                                </div>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent side="right" className="max-w-xs">
                              <div className="space-y-1">
                                <p className="font-semibold">{entry.subject}</p>
                                <p><span className="text-muted-foreground">Batch:</span> {entry.batchCode}</p>
                                <p><span className="text-muted-foreground">Faculty:</span> {entry.faculty}{entry.intern ? ` & ${entry.intern}` : ''}</p>
                                <p><span className="text-muted-foreground">Room:</span> {entry.room}</p>
                                <p><span className="text-muted-foreground">Type:</span> {entry.sessionType}</p>

                                {entry.hasConflict && (
                                  <p className="text-destructive">⚠️ {entry.conflictReason}</p>
                                )}
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        ))}
                        {entries.length === 0 && (
                          <div className="flex h-full min-h-[70px] items-center justify-center">
                            <span className="text-xs text-muted-foreground/50">-</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}