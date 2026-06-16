import { 
  Users, 
  BookOpen, 
  Building2, 
  Calendar, 
  AlertTriangle,
  CheckCircle2,
  Clock,
  TrendingUp
} from 'lucide-react';
import { StatsCard } from './StatsCard';
import { mockStats, mockConflicts, mockScheduleEntries } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export function Dashboard() {
  const recentEntries = mockScheduleEntries.slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">
          Overview of your scheduling system for January 2026
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Batches"
          value={mockStats.totalBatches}
          subtitle="Active this month"
          icon={BookOpen}
          variant="primary"
        />
        <StatsCard
          title="Faculty Members"
          value={mockStats.totalFaculty}
          subtitle="Currently teaching"
          icon={Users}
          variant="default"
        />
        <StatsCard
          title="Rooms & Labs"
          value={mockStats.totalRooms}
          subtitle="Available"
          icon={Building2}
          variant="default"
        />
        <StatsCard
          title="Conflicts"
          value={mockStats.conflictCount}
          subtitle="Need resolution"
          icon={AlertTriangle}
          variant={mockStats.conflictCount > 0 ? 'destructive' : 'success'}
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard
          title="Scheduled Sessions"
          value={mockStats.totalScheduledSessions}
          icon={Calendar}
          variant="success"
        />
        <StatsCard
          title="Fixed Slots"
          value={mockStats.fixedSlots}
          subtitle="Pre-assigned timings"
          icon={CheckCircle2}
          variant="primary"
        />
        <StatsCard
          title="Flexible Slots"
          value={mockStats.flexibleSlots}
          subtitle="Can be adjusted"
          icon={Clock}
          variant="default"
        />
      </div>

      {/* Utilization & Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Resource Utilization */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Resource Utilization
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium">Lab Utilization</span>
                <span className="text-muted-foreground">{mockStats.labUtilization}%</span>
              </div>
              <Progress value={mockStats.labUtilization} className="h-2" />
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium">Classroom Utilization</span>
                <span className="text-muted-foreground">{mockStats.classroomUtilization}%</span>
              </div>
              <Progress value={mockStats.classroomUtilization} className="h-2" />
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="font-medium">Faculty Load Average</span>
                <span className="text-muted-foreground">72%</span>
              </div>
              <Progress value={72} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Active Conflicts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Active Conflicts
            </CardTitle>
          </CardHeader>
          <CardContent>
            {mockConflicts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <CheckCircle2 className="h-12 w-12 text-success" />
                <p className="mt-2 font-medium">No conflicts detected</p>
                <p className="text-sm text-muted-foreground">All schedules are valid</p>
              </div>
            ) : (
              <div className="space-y-3">
                {mockConflicts.map((conflict) => (
                  <div
                    key={conflict.id}
                    className={`rounded-lg border p-3 ${
                      conflict.severity === 'error'
                        ? 'border-destructive/30 bg-destructive/5'
                        : 'border-warning/30 bg-warning/5'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <AlertTriangle className={`mt-0.5 h-4 w-4 flex-shrink-0 ${
                        conflict.severity === 'error' ? 'text-destructive' : 'text-warning'
                      }`} />
                      <div>
                        <p className="text-sm font-medium">{conflict.message}</p>
                        {conflict.suggestion && (
                          <p className="mt-1 text-xs text-muted-foreground">
                            💡 {conflict.suggestion}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Schedule Entries */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Recent Schedule Entries
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="pb-3 text-left font-medium text-muted-foreground">Batch</th>
                  <th className="pb-3 text-left font-medium text-muted-foreground">Subject</th>
                  <th className="pb-3 text-left font-medium text-muted-foreground">Faculty</th>
                  <th className="pb-3 text-left font-medium text-muted-foreground">Room</th>
                  <th className="pb-3 text-left font-medium text-muted-foreground">Time</th>
                  <th className="pb-3 text-left font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentEntries.map((entry) => (
                  <tr key={entry.id} className="border-b last:border-0">
                    <td className="py-3 font-medium">{entry.batchCode}</td>
                    <td className="py-3">{entry.subject}</td>
                    <td className="py-3">{entry.faculty}</td>
                    <td className="py-3">
                      <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${
                        entry.sessionType === 'practical'
                          ? 'bg-slot-lab/10 text-slot-lab'
                          : 'bg-slot-classroom/10 text-slot-classroom'
                      }`}>
                        {entry.room}
                      </span>
                    </td>
                    <td className="py-3 text-muted-foreground">{entry.timeSlot}</td>
                    <td className="py-3">
                      {entry.hasConflict ? (
                        <span className="error-badge">Conflict</span>
                      ) : entry.isFixed ? (
                        <span className="success-badge">Fixed</span>
                      ) : (
                        <span className="warning-badge">Flexible</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
