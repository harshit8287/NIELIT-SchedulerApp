import { Users, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useSchedule } from '@/context/ScheduleContext';
import { AddBatchDialog } from '@/components/dialogs/AddBatchDialog';
import { toast } from 'sonner';

export function BatchList() {
  const { batches, scheduleEntries, deleteBatch } = useSchedule();

  const getBatchStats = (batchCode: string) => {
    const entries = scheduleEntries.filter(e => e.batchCode === batchCode);
    const conflicts = entries.filter(e => e.hasConflict).length;
    const fixedSlots = entries.filter(e => e.isFixed).length;
    return { totalSessions: entries.length, conflicts, fixedSlots };
  };

  const handleDelete = (id: string, batchCode: string) => {
    deleteBatch(id);
    toast.success(`Batch ${batchCode} deleted`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Batches</h2>
          <p className="text-muted-foreground">
            Manage and view all active batches
          </p>
        </div>
        <AddBatchDialog />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {batches.map((batch) => {
          const stats = getBatchStats(batch.batchCode);
          
          return (
            <Card key={batch.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-base">{batch.batchCode}</CardTitle>
                    <div className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{batch.strength} students</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {stats.conflicts > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        {stats.conflicts} conflict{stats.conflicts > 1 ? 's' : ''}
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => handleDelete(batch.id, batch.batchCode)}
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
                    {batch.subjects.map((subject) => (
                      <Badge key={subject} variant="secondary" className="text-xs">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-2 pt-2 border-t">
                  <div className="text-center">
                    <p className="text-lg font-semibold">{stats.totalSessions}</p>
                    <p className="text-xs text-muted-foreground">Sessions</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-primary">{stats.fixedSlots}</p>
                    <p className="text-xs text-muted-foreground">Fixed</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-green-600">
                      {stats.totalSessions - stats.fixedSlots}
                    </p>
                    <p className="text-xs text-muted-foreground">Flexible</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {batches.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No batches added yet. Click "Add Batch" to get started.</p>
        </div>
      )}
    </div>
  );
}
