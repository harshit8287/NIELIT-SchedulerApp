import { Filter, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useSchedule } from '@/context/ScheduleContext';
import type { ScheduleFilter } from '@/types/scheduling';

interface ScheduleFiltersProps {
  filter: ScheduleFilter;
  onFilterChange: (filter: ScheduleFilter) => void;
}

export function ScheduleFilters({ filter, onFilterChange }: ScheduleFiltersProps) {
  const { batches, faculty, rooms } = useSchedule();
  const updateFilter = (key: keyof ScheduleFilter, value: string | boolean | undefined) => {
    const newValue = value === 'all' ? undefined : value;
    onFilterChange({
      ...filter,
      [key]: newValue,
    });
  };

  const clearFilters = () => {
    onFilterChange({});
  };

  const hasActiveFilters = filter.batchCode || filter.facultyName || filter.roomName || filter.showConflictsOnly;

  return (
    <div className="filter-panel">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Filters</span>
        </div>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters} className="h-7 text-xs">
            <X className="mr-1 h-3 w-3" />
            Clear All
          </Button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Batch Filter */}
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Batch</Label>
          <Select
            value={filter.batchCode || 'all'}
            onValueChange={(value) => updateFilter('batchCode', value)}
          >
            <SelectTrigger className="h-9">
              <SelectValue placeholder="All Batches" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Batches</SelectItem>
              {batches.map((batch) => (
                <SelectItem key={batch.id} value={batch.batchCode}>
                  {batch.batchCode}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Faculty Filter */}
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Faculty</Label>
          <Select
            value={filter.facultyName || 'all'}
            onValueChange={(value) => updateFilter('facultyName', value)}
          >
            <SelectTrigger className="h-9">
              <SelectValue placeholder="All Faculty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Faculty</SelectItem>
              {faculty.map((f) => (
                <SelectItem key={f.id} value={f.name}>
                  {f.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Room Filter */}
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Room / Lab</Label>
          <Select
            value={filter.roomName || 'all'}
            onValueChange={(value) => updateFilter('roomName', value)}
          >
            <SelectTrigger className="h-9">
              <SelectValue placeholder="All Rooms" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Rooms</SelectItem>
              {rooms.map((room) => (
                <SelectItem key={room.id} value={room.name}>
                  {room.name} ({room.type === 'lab' ? 'Lab' : 'CR'}) - Cap: {room.capacity}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Conflicts Toggle */}
        <div className="flex items-end pb-1">
          <div className="flex items-center gap-2">
            <Switch
              id="conflicts-only"
              checked={filter.showConflictsOnly || false}
              onCheckedChange={(checked) => updateFilter('showConflictsOnly', checked)}
            />
            <Label htmlFor="conflicts-only" className="text-sm cursor-pointer">
              Show Conflicts Only
            </Label>
          </div>
        </div>
      </div>
    </div>
  );
}
