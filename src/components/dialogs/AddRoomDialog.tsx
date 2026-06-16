import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useSchedule } from '@/context/ScheduleContext';
import { toast } from 'sonner';

export function AddRoomDialog() {
  const { addRoom } = useSchedule();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [type, setType] = useState<'lab' | 'classroom'>('lab');
  const [capacity, setCapacity] = useState('');

  const handleSubmit = () => {
    if (!name.trim()) {
      toast.error('Please enter room name');
      return;
    }
    if (!capacity || parseInt(capacity) <= 0) {
      toast.error('Please enter a valid capacity');
      return;
    }

    addRoom({
      name: name.trim(),
      type,
      capacity: parseInt(capacity),
      availabilitySlots: [],
      reservedBatches: [],
    });

    toast.success(`${type === 'lab' ? 'Lab' : 'Classroom'} ${name} added successfully`);
    setOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setName('');
    setType('lab');
    setCapacity('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Room
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Room/Lab</DialogTitle>
          <DialogDescription>
            Create a new room or lab for scheduling
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Room Name</Label>
            <Input
              id="name"
              placeholder="e.g., LAB4 or CR104"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="type">Type</Label>
            <Select value={type} onValueChange={(value: 'lab' | 'classroom') => setType(value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                <SelectItem value="lab">Computer Lab</SelectItem>
                <SelectItem value="classroom">Classroom</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="capacity">Capacity</Label>
            <Input
              id="capacity"
              type="number"
              placeholder="Number of seats"
              value={capacity}
              onChange={(e) => setCapacity(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Add Room</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
