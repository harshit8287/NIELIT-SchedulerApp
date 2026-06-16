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

export function AddInternDialog() {
  const { addIntern, faculty } = useSchedule();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [assistsFaculty, setAssistsFaculty] = useState<string>('');

  const handleSubmit = () => {
    if (!name.trim()) {
      toast.error('Please enter intern name');
      return;
    }

    addIntern({
      name: name.trim(),
      assistsFaculty: assistsFaculty || undefined,
    });

    toast.success(`${name} added as intern`);
    setOpen(false);
    setName('');
    setAssistsFaculty('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary">
          <Plus className="mr-2 h-4 w-4" />
          Add Intern
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Intern</DialogTitle>
          <DialogDescription>
            Interns assist faculty during sessions
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="intern-name">Intern Name</Label>
            <Input
              id="intern-name"
              placeholder="e.g., Riya Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label>Assists Faculty (optional)</Label>
            <Select value={assistsFaculty} onValueChange={setAssistsFaculty}>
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
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Add Intern</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
