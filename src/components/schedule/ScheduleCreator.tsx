import { useEffect, useState } from 'react';
import { CalendarPlus, Users, User, Building2, BookOpen, Clock, Trash2, Pencil } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useSchedule } from '@/context/ScheduleContext';
import { AddScheduleEntryDialog } from '@/components/dialogs/AddScheduleEntryDialog';
import { toast } from 'sonner';
import type { ScheduleEntry } from '@/types/scheduling';

interface ScheduleCreatorProps {
  editEntryId?: string | null;
  onEditHandled?: () => void;
}

export function ScheduleCreator({ editEntryId, onEditHandled }: ScheduleCreatorProps = {}) {
  const { scheduleEntries, batches, faculty, rooms, deleteScheduleEntry } = useSchedule();
  const [editingEntry, setEditingEntry] = useState<ScheduleEntry | null>(null);
  const [editOpen, setEditOpen] = useState(false);

  // Open edit dialog when a target is provided from outside (e.g. from Conflicts → Resolve)
  useEffect(() => {
    if (editEntryId) {
      const target = scheduleEntries.find((e) => e.id === editEntryId);
      if (target) {
        setEditingEntry(target);
        setEditOpen(true);
      }
      onEditHandled?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editEntryId]);

  const handleDelete = (id: string) => {
    deleteScheduleEntry(id);
    toast.success('Schedule entry deleted');
  };

  const handleEdit = (entry: ScheduleEntry) => {
    setEditingEntry(entry);
    setEditOpen(true);
  };

  const recentEntries = [...scheduleEntries]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Create Schedule</h2>
          <p className="text-muted-foreground">
            Manually create schedule entries for your batches
          </p>
        </div>
        <AddScheduleEntryDialog />
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Batches</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{batches.length}</div>
            <p className="text-xs text-muted-foreground">Available for scheduling</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Faculty Members</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{faculty.length}</div>
            <p className="text-xs text-muted-foreground">Ready to assign</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rooms & Labs</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{rooms.length}</div>
            <p className="text-xs text-muted-foreground">Available infrastructure</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled Sessions</CardTitle>
            <CalendarPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scheduleEntries.length}</div>
            <p className="text-xs text-muted-foreground">
              {scheduleEntries.filter(e => e.hasConflict).length} conflicts
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Entries */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Schedule Entries</CardTitle>
          <CardDescription>Your most recent schedule additions</CardDescription>
        </CardHeader>
        <CardContent>
          {recentEntries.length > 0 ? (
            <div className="space-y-3">
              {recentEntries.map((entry) => (
                <div
                  key={entry.id}
                  className={`flex items-center justify-between p-3 rounded-lg border ${
                    entry.hasConflict ? 'border-destructive bg-destructive/5' : 'bg-muted/50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${
                      entry.sessionType === 'practical' ? 'bg-blue-100' : 'bg-green-100'
                    }`}>
                      {entry.sessionType === 'practical' ? (
                        <BookOpen className="h-4 w-4 text-blue-600" />
                      ) : (
                        <BookOpen className="h-4 w-4 text-green-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{entry.subject}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{entry.batchCode}</span>
                        <span>•</span>
                        <span>{entry.faculty}{entry.intern ? ` & ${entry.intern}` : ''}</span>

                        <span>•</span>
                        <span>{entry.room}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm">
                        <Clock className="h-3 w-3" />
                        {entry.timeSlot}
                      </div>
                      <p className="text-xs text-muted-foreground">{entry.date}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {entry.isFixed && (
                        <Badge variant="outline" className="text-xs">Fixed</Badge>
                      )}
                      {entry.hasConflict && (
                        <Badge variant="destructive" className="text-xs">Conflict</Badge>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-primary"
                        onClick={() => handleEdit(entry)}
                        title="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        onClick={() => handleDelete(entry.id)}
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <CalendarPlus className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No schedule entries yet</p>
              <p className="text-sm text-muted-foreground">
                Click "Add Schedule" to create your first entry
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Help Section */}
      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg">How to Create a Schedule</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>1. First, add your <strong>Batches</strong>, <strong>Faculty</strong>, and <strong>Rooms/Labs</strong> from their respective pages.</p>
          <p>2. Click <strong>"Add Schedule"</strong> to create a new schedule entry.</p>
          <p>3. Select the batch, faculty, room, date, and time slot.</p>
          <p>4. The system will automatically detect conflicts if the same room/faculty/batch is double-booked.</p>
          <p>5. View the complete schedule in the <strong>"Schedule View"</strong> section.</p>
        </CardContent>
      </Card>

      {/* Controlled edit dialog */}
      <AddScheduleEntryDialog
        entry={editingEntry}
        open={editOpen}
        onOpenChange={(o) => {
          setEditOpen(o);
          if (!o) setEditingEntry(null);
        }}
        hideTrigger
      />
    </div>
  );
}
