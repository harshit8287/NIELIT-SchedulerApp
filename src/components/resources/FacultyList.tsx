import { User, Trash2, GraduationCap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useSchedule } from '@/context/ScheduleContext';
import { AddFacultyDialog } from '@/components/dialogs/AddFacultyDialog';
import { AddInternDialog } from '@/components/dialogs/AddInternDialog';
import { toast } from 'sonner';

export function FacultyList() {
  const { faculty, interns, scheduleEntries, deleteFaculty, deleteIntern } = useSchedule();


  const getFacultyStats = (facultyName: string) => {
    const entries = scheduleEntries.filter(e => e.faculty === facultyName);
    const weeklyLoad = entries.length;
    const maxLoad = 15;
    const loadPercentage = Math.min((weeklyLoad / maxLoad) * 100, 100);
    const conflicts = entries.filter(e => e.hasConflict).length;
    return { weeklyLoad, loadPercentage, conflicts };
  };

  const handleDelete = (id: string, name: string) => {
    deleteFaculty(id);
    toast.success(`${name} removed from faculty list`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Faculty</h2>
          <p className="text-muted-foreground">
            View faculty assignments and availability
          </p>
        </div>
        <AddFacultyDialog />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {faculty.map((f) => {
          const stats = getFacultyStats(f.name);
          
          return (
            <Card key={f.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-base">{f.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {f.assignedSubjects.length} subject{f.assignedSubjects.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {stats.conflicts > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        {stats.conflicts} conflict
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => handleDelete(f.id, f.name)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2">Subjects</p>
                  <div className="flex flex-wrap gap-1">
                    {f.assignedSubjects.map((subject) => (
                      <Badge key={subject} variant="outline" className="text-xs">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2">Assigned Batches</p>
                  <div className="flex flex-wrap gap-1">
                    {f.assignedBatches.length > 0 ? (
                      f.assignedBatches.map((batch) => (
                        <Badge key={batch} variant="secondary" className="text-xs">
                          {batch.split('-').slice(-2).join('-')}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-xs text-muted-foreground">No batches assigned</span>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Weekly Load</span>
                    <span className="font-medium">{stats.weeklyLoad} sessions</span>
                  </div>
                  <Progress 
                    value={stats.loadPercentage} 
                    className={`h-2 ${stats.loadPercentage > 80 ? '[&>div]:bg-orange-500' : ''}`}
                  />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {faculty.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No faculty added yet. Click "Add Faculty" to get started.</p>
        </div>
      )}

      {/* Interns Section */}
      <div className="flex items-center justify-between pt-4 border-t">
        <div>
          <h3 className="text-xl font-bold tracking-tight flex items-center gap-2">
            <GraduationCap className="h-5 w-5" />
            Interns
          </h3>
          <p className="text-sm text-muted-foreground">
            Interns who assist faculty during sessions
          </p>
        </div>
        <AddInternDialog />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {interns.map((intern) => {
          const sessions = scheduleEntries.filter((e) => e.intern === intern.name).length;
          return (
            <Card key={intern.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                    <GraduationCap className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-base">{intern.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {intern.assistsFaculty
                        ? `Assists ${intern.assistsFaculty}`
                        : 'Open assistant'}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    onClick={() => {
                      deleteIntern(intern.id);
                      toast.success(`${intern.name} removed`);
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Assigned Sessions</span>
                  <span className="font-medium">{sessions}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {interns.length === 0 && (
        <div className="text-center py-8 border rounded-lg border-dashed">
          <p className="text-muted-foreground text-sm">
            No interns added yet. Click "Add Intern" to add one.
          </p>
        </div>
      )}
    </div>
  );
}

