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

export function AddFacultyDialog() {
  const { addFaculty, batches } = useSchedule();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [subjectInput, setSubjectInput] = useState('');
  const [subjects, setSubjects] = useState<string[]>([]);
  const [selectedBatches, setSelectedBatches] = useState<string[]>([]);

  const handleAddSubject = () => {
    if (subjectInput.trim() && !subjects.includes(subjectInput.trim())) {
      setSubjects([...subjects, subjectInput.trim()]);
      setSubjectInput('');
    }
  };

  const handleRemoveSubject = (subject: string) => {
    setSubjects(subjects.filter(s => s !== subject));
  };

  const toggleBatch = (batchCode: string) => {
    if (selectedBatches.includes(batchCode)) {
      setSelectedBatches(selectedBatches.filter(b => b !== batchCode));
    } else {
      setSelectedBatches([...selectedBatches, batchCode]);
    }
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      toast.error('Please enter faculty name');
      return;
    }

    addFaculty({
      name: name.trim(),
      availabilitySlots: [],
      assignedBatches: selectedBatches,
      assignedSubjects: subjects,
    });

    toast.success(`${name} added successfully`);
    setOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setName('');
    setSubjects([]);
    setSubjectInput('');
    setSelectedBatches([]);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Faculty
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Faculty</DialogTitle>
          <DialogDescription>
            Add a faculty member with their subjects and batch assignments
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Faculty Name</Label>
            <Input
              id="name"
              placeholder="e.g., Dr. Smith"
              value={name}
              onChange={(e) => setName(e.target.value)}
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
          <div className="grid gap-2">
            <Label>Assign to Batches</Label>
            <div className="flex flex-wrap gap-2">
              {batches.map((batch) => (
                <Badge
                  key={batch.id}
                  variant={selectedBatches.includes(batch.batchCode) ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => toggleBatch(batch.batchCode)}
                >
                  {batch.batchCode}
                </Badge>
              ))}
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Add Faculty</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
