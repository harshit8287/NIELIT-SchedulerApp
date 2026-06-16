import { Monitor, Presentation, Users, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useSchedule } from '@/context/ScheduleContext';
import { AddRoomDialog } from '@/components/dialogs/AddRoomDialog';
import { toast } from 'sonner';

export function RoomList() {
  const { rooms, scheduleEntries, deleteRoom } = useSchedule();

  const getRoomStats = (roomName: string) => {
    const entries = scheduleEntries.filter(e => e.room === roomName);
    const totalSlots = 45;
    const usedSlots = entries.length;
    const utilizationPercentage = (usedSlots / totalSlots) * 100;
    return { usedSlots, utilizationPercentage };
  };

  const handleDelete = (id: string, name: string) => {
    deleteRoom(id);
    toast.success(`${name} deleted`);
  };

  const labs = rooms.filter(r => r.type === 'lab');
  const classrooms = rooms.filter(r => r.type === 'classroom');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Rooms & Labs</h2>
          <p className="text-muted-foreground">
            Infrastructure availability and utilization
          </p>
        </div>
        <AddRoomDialog />
      </div>

      {/* Labs Section */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Monitor className="h-5 w-5 text-blue-600" />
          <h3 className="text-lg font-semibold">Computer Labs</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {labs.map((room) => {
            const stats = getRoomStats(room.name);
            
            return (
              <Card key={room.id} className="border-blue-200 hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                        <Monitor className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{room.name}</CardTitle>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Users className="h-3 w-3" />
                          <span>Capacity: {room.capacity}</span>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => handleDelete(room.id, room.name)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Utilization</span>
                      <span className="font-medium">{stats.utilizationPercentage.toFixed(0)}%</span>
                    </div>
                    <Progress 
                      value={stats.utilizationPercentage} 
                      className="h-2 [&>div]:bg-blue-600"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between text-sm pt-2 border-t">
                    <span className="text-muted-foreground">Sessions this week</span>
                    <Badge variant="secondary">{stats.usedSlots} / 45</Badge>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        {labs.length === 0 && (
          <p className="text-muted-foreground text-center py-4">No labs added yet</p>
        )}
      </div>

      {/* Classrooms Section */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Presentation className="h-5 w-5 text-green-600" />
          <h3 className="text-lg font-semibold">Classrooms</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {classrooms.map((room) => {
            const stats = getRoomStats(room.name);
            
            return (
              <Card key={room.id} className="border-green-200 hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100">
                        <Presentation className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{room.name}</CardTitle>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Users className="h-3 w-3" />
                          <span>Capacity: {room.capacity}</span>
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => handleDelete(room.id, room.name)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Utilization</span>
                      <span className="font-medium">{stats.utilizationPercentage.toFixed(0)}%</span>
                    </div>
                    <Progress 
                      value={stats.utilizationPercentage} 
                      className="h-2 [&>div]:bg-green-600"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between text-sm pt-2 border-t">
                    <span className="text-muted-foreground">Sessions this week</span>
                    <Badge variant="secondary">{stats.usedSlots} / 45</Badge>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        {classrooms.length === 0 && (
          <p className="text-muted-foreground text-center py-4">No classrooms added yet</p>
        )}
      </div>
    </div>
  );
}
