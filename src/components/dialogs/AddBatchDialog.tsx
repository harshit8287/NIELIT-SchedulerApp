import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useSchedule } from '@/context/ScheduleContext';
import { toast } from 'sonner';

export function AddBatchDialog() {
  const { addBatch } = useSchedule();
  const [open, setOpen] = useState(false);
  const [batchCode, setBatchCode] = useState('');
  const [strength, setStrength] = useState('');
  const [subjectInput, setSubjectInput] = useState('');
  const [subjects, setSubjects] = useState<string[]>([]);

  const handleAddSubject = () => {
    if (subjectInput.trim() && !subjects.includes(subjectInput.trim())) {
      setSubjects([...subjects, subjectInput.trim()]);
      setSubjectInput('');
    }
  };

  const handleRemoveSubject = (subject: string) => {
    setSubjects(subjects.filter(s => s !== subject));
  };

  const handleSubmit = () => {
    if (!batchCode.trim()) {
      toast.error('Please enter a batch code');
      return;
    }
    if (!strength || parseInt(strength) <= 0) {
      toast.error('Please enter a valid strength');
      return;
    }

    addBatch({
      batchCode: batchCode.trim(),
      strength: parseInt(strength),
      subjects,
    });

    toast.success(`Batch ${batchCode} added successfully`);
    setOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setBatchCode('');
    setStrength('');
    setSubjects([]);
    setSubjectInput('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Batch
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Batch</DialogTitle>
          <DialogDescription>
            Create a new batch with subjects
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="batchCode">Batch Code</Label>
            <Input
              id="batchCode"
              placeholder="e.g., NIELIT-O-JAN26-C"
              value={batchCode}
              onChange={(e) => setBatchCode(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="strength">Strength</Label>
            <Input
              id="strength"
              type="number"
              placeholder="Number of students"
              value={strength}
              onChange={(e) => setStrength(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label>Subjects</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Add subject"
                value={subjectInput}
                onChange={(e) => setSubjectInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddSubject()}
              />
              <Button type="button" variant="secondary" onClick={handleAddSubject}>
                Add
              </Button>
            </div>
            {subjects.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {subjects.map((subject) => (
                  <Badge key={subject} variant="secondary" className="gap-1">
                    {subject}
                    <X
                      className="h-3 w-3 cursor-pointer"
                      onClick={() => handleRemoveSubject(subject)}
                    />
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Add Batch</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
