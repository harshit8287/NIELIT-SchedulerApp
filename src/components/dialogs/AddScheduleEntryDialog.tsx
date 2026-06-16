import { useEffect, useState } from 'react';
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
import { Checkbox } from '@/components/ui/checkbox';
import { useSchedule } from '@/context/ScheduleContext';
import { TIME_SLOTS, type ScheduleEntry } from '@/types/scheduling';
import { toast } from 'sonner';

interface AddScheduleEntryDialogProps {
  entry?: ScheduleEntry | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  hideTrigger?: boolean;
}

const EMPTY_FORM = {
  batchCode: '',
  subject: '',
  faculty: '',
  intern: '',
  room: '',
  timeSlot: '',
  date: '',
  sessionType: 'theory' as 'theory' | 'practical',
  isFixed: false,
};

export function AddScheduleEntryDialog({
  entry = null,
  open: controlledOpen,
  onOpenChange,
  hideTrigger = false,
}: AddScheduleEntryDialogProps = {}) {
  const { addScheduleEntry, updateScheduleEntry, batches, faculty, interns, rooms } = useSchedule();
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen! : internalOpen;
  const setOpen = (v: boolean) => {
    if (!isControlled) setInternalOpen(v);
    onOpenChange?.(v);
  };

  const isEdit = !!entry;
  const [formData, setFormData] = useState(EMPTY_FORM);

  useEffect(() => {
    if (open) {
      if (entry) {
        setFormData({
          batchCode: entry.batchCode,
          subject: entry.subject,
          faculty: entry.faculty,
          intern: entry.intern || '',
          room: entry.room,
          timeSlot: entry.timeSlot,
          date: entry.date,
          sessionType: entry.sessionType,
          isFixed: entry.isFixed,
        });
      } else {
        setFormData(EMPTY_FORM);
      }
    }
  }, [open, entry]);

  const handleSubmit = () => {
    if (!formData.batchCode) return toast.error('Please select a batch');
    if (!formData.subject.trim()) return toast.error('Please enter subject name');
    if (!formData.faculty) return toast.error('Please select faculty');
    if (!formData.room) return toast.error('Please select a room');
    if (!formData.timeSlot) return toast.error('Please select a time slot');
    if (!formData.date) return toast.error('Please select a date');

    const payload = {
      batchCode: formData.batchCode,
      subject: formData.subject.trim(),
      faculty: formData.faculty,
      intern: formData.intern || undefined,
      room: formData.room,
      timeSlot: formData.timeSlot,
      date: formData.date,
      sessionType: formData.sessionType,
      isFixed: formData.isFixed,
    };

    if (isEdit && entry) {
      updateScheduleEntry(entry.id, payload);
      toast.success('Schedule entry updated');
    } else {
      addScheduleEntry(payload);
      toast.success('Schedule entry added successfully');
    }
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {!hideTrigger && (
        <DialogTrigger asChild>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Schedule
          </Button>
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit Schedule Entry' : 'Add Schedule Entry'}</DialogTitle>
          <DialogDescription>
            {isEdit ? 'Update this schedule entry. Conflicts will be re-checked.' : 'Create a new class schedule entry'}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Batch</Label>
              <Select
                value={formData.batchCode}
                onValueChange={(value) => setFormData({ ...formData, batchCode: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select batch" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  {batches.map((batch) => (
                    <SelectItem key={batch.id} value={batch.batchCode}>
                      {batch.batchCode}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Subject</Label>
              <Input
                placeholder="Enter subject"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Faculty</Label>
              <Select
                value={formData.faculty}
                onValueChange={(value) => setFormData({ ...formData, faculty: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select faculty" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  {faculty.map((f) => (
                    <SelectItem key={f.id} value={f.name}>
                      {f.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Room/Lab</Label>
              <Select
                value={formData.room}
                onValueChange={(value) => setFormData({ ...formData, room: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select room" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  {rooms.map((room) => (
                    <SelectItem key={room.id} value={room.name}>
                      {room.name} ({room.type === 'lab' ? 'Lab' : 'CR'})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-2">
            <Label>Intern (optional)</Label>
            <Select
              value={formData.intern || 'none'}
              onValueChange={(value) =>
                setFormData({ ...formData, intern: value === 'none' ? '' : value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select intern (optional)" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                <SelectItem value="none">— None —</SelectItem>
                {interns.map((i) => (
                  <SelectItem key={i.id} value={i.name}>
                    {i.name}
                    {i.assistsFaculty ? ` (assists ${i.assistsFaculty})` : ''}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Date</Label>
              <Input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label>Time Slot</Label>
              <Select
                value={formData.timeSlot}
                onValueChange={(value) => setFormData({ ...formData, timeSlot: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  {TIME_SLOTS.map((slot) => (
                    <SelectItem key={slot.id} value={slot.label}>
                      {slot.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label>Session Type</Label>
              <Select
                value={formData.sessionType}
                onValueChange={(value: 'theory' | 'practical') =>
                  setFormData({ ...formData, sessionType: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  <SelectItem value="theory">Theory</SelectItem>
                  <SelectItem value="practical">Practical</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2 pt-6">
              <Checkbox
                id="isFixed"
                checked={formData.isFixed}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, isFixed: checked as boolean })
                }
              />
              <Label htmlFor="isFixed" className="cursor-pointer">
                Fixed slot (cannot be rescheduled)
              </Label>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>{isEdit ? 'Save Changes' : 'Add Entry'}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
