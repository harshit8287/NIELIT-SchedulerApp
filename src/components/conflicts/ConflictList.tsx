import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Clock,
  Users,
  Building2,
  Lightbulb,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useSchedule } from '@/context/ScheduleContext';
import { cn } from '@/lib/utils';

const conflictTypeLabels = {
  room_overlap: { label: 'Room Overlap', icon: Building2, color: 'text-slot-lab' },
  faculty_overlap: { label: 'Faculty Overlap', icon: Users, color: 'text-destructive' },
  batch_overlap: { label: 'Batch Overlap', icon: Users, color: 'text-warning' },
  capacity_insufficient: { label: 'Capacity Issue', icon: Building2, color: 'text-warning' },
  room_type_mismatch: { label: 'Room Type Mismatch', icon: Building2, color: 'text-destructive' },
  faculty_unavailable: { label: 'Faculty Unavailable', icon: Clock, color: 'text-destructive' },
  timing_conflict: { label: 'Timing Conflict', icon: Clock, color: 'text-warning' },
};

interface ConflictListProps {
  onResolve?: (entryId: string) => void;
}

export function ConflictList({ onResolve }: ConflictListProps) {
  const { conflicts, scheduleEntries, checkConflicts } = useSchedule();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  // Ensure conflicts are recomputed across ALL entries (every week) when this view opens
  useEffect(() => {
    checkConflicts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const errorConflicts = conflicts.filter((c) => c.severity === 'error');
  const warningConflicts = conflicts.filter((c) => c.severity === 'warning');

  const toggle = (id: string) => setExpanded((p) => ({ ...p, [id]: !p[id] }));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Conflicts</h2>
        <p className="text-muted-foreground">
          Review and resolve scheduling conflicts across all weeks
        </p>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-destructive/30 bg-destructive/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10">
                <XCircle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold text-destructive">{errorConflicts.length}</p>
                <p className="text-sm text-muted-foreground">Critical Errors</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-warning/30 bg-warning/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-warning/10">
                <AlertTriangle className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-warning">{warningConflicts.length}</p>
                <p className="text-sm text-muted-foreground">Warnings</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-success/30 bg-success/5">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success/10">
                <CheckCircle2 className="h-5 w-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-success">
                  {scheduleEntries.filter((e) => !e.hasConflict).length}
                </p>
                <p className="text-sm text-muted-foreground">Valid Entries</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Conflict List */}
      {conflicts.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <CheckCircle2 className="h-16 w-16 text-success" />
            <h3 className="mt-4 text-xl font-semibold">No Conflicts Found</h3>
            <p className="mt-2 text-center text-muted-foreground">
              All schedule entries are valid and have no conflicts.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <h3 className="font-semibold">All Conflicts ({conflicts.length})</h3>

          {conflicts.map((conflict) => {
            const typeInfo = conflictTypeLabels[conflict.type];
            const Icon = typeInfo.icon;
            const affectedEntries = scheduleEntries.filter((e) =>
              conflict.affectedEntries.includes(e.id)
            );
            const isOpen = !!expanded[conflict.id];

            return (
              <Card
                key={conflict.id}
                className={cn(
                  'transition-all hover:shadow-md',
                  conflict.severity === 'error' ? 'border-destructive/30' : 'border-warning/30'
                )}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div
                        className={cn(
                          'flex h-10 w-10 items-center justify-center rounded-full',
                          conflict.severity === 'error' ? 'bg-destructive/10' : 'bg-warning/10'
                        )}
                      >
                        <Icon
                          className={cn(
                            'h-5 w-5',
                            conflict.severity === 'error' ? 'text-destructive' : 'text-warning'
                          )}
                        />
                      </div>
                      <div>
                        <CardTitle className="text-base flex items-center gap-2">
                          {typeInfo.label}
                          <Badge
                            variant={conflict.severity === 'error' ? 'destructive' : 'outline'}
                            className="text-xs"
                          >
                            {conflict.severity}
                          </Badge>
                        </CardTitle>
                        <CardDescription className="mt-1">{conflict.message}</CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {affectedEntries.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-2">
                        Affected Entries
                      </p>
                      <div className="space-y-2">
                        {affectedEntries.map((entry) => (
                          <div
                            key={entry.id}
                            className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border bg-muted/50 p-2 text-sm"
                          >
                            <span className="font-medium">{entry.batchCode}</span>
                            <span className="text-muted-foreground">•</span>
                            <span>{entry.subject}</span>
                            <span className="text-muted-foreground">•</span>
                            <span>{entry.timeSlot}</span>
                            <span className="text-muted-foreground">•</span>
                            <span>{entry.room}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {isOpen && (
                    <div className="rounded-lg border bg-background p-3 space-y-3">
                      <p className="text-xs font-semibold uppercase text-muted-foreground">
                        Full Details
                      </p>
                      {affectedEntries.map((entry) => (
                        <div key={entry.id} className="text-sm space-y-1">
                          <p className="font-medium">{entry.subject} — {entry.batchCode}</p>
                          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-muted-foreground">
                            <div><span className="font-medium text-foreground">Date:</span> {entry.date}</div>
                            <div><span className="font-medium text-foreground">Time:</span> {entry.timeSlot}</div>
                            <div><span className="font-medium text-foreground">Faculty:</span> {entry.faculty}{entry.intern ? ` & ${entry.intern}` : ''}</div>
                            <div><span className="font-medium text-foreground">Room:</span> {entry.room}</div>
                            <div><span className="font-medium text-foreground">Type:</span> {entry.sessionType}</div>
                            <div><span className="font-medium text-foreground">Fixed:</span> {entry.isFixed ? 'Yes' : 'No'}</div>
                          </div>
                          {entry.conflictReason && (
                            <p className="text-xs text-destructive mt-1">
                              ⚠ {entry.conflictReason}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {conflict.suggestion && (
                    <div className="flex items-start gap-2 rounded-lg border border-info/30 bg-info/5 p-3">
                      <Lightbulb className="h-4 w-4 text-info flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">Suggestion: </span>
                        {conflict.suggestion}
                      </p>
                    </div>
                  )}

                  <div className="flex gap-2 pt-2">
                    <Button size="sm" variant="outline" onClick={() => toggle(conflict.id)}>
                      {isOpen ? (
                        <>
                          <ChevronUp className="mr-1 h-4 w-4" /> Hide Details
                        </>
                      ) : (
                        <>
                          <ChevronDown className="mr-1 h-4 w-4" /> View Details
                        </>
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="default"
                      disabled={affectedEntries.length === 0}
                      onClick={() => onResolve?.(affectedEntries[0]?.id)}
                    >
                      Resolve
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
