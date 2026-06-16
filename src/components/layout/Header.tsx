import { Menu, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import nielitLogo from '@/assets/nielit-logo.jpg';
import { useSchedule } from '@/context/ScheduleContext';

interface HeaderProps {
  onMenuToggle: () => void;
}

export function Header({ onMenuToggle }: HeaderProps) {
  const { conflicts } = useSchedule();
  const conflictCount = conflicts.length;
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={onMenuToggle}>
            <Menu className="h-5 w-5" />
          </Button>

          <div className="flex items-center gap-3">
            <img src={nielitLogo} alt="NIELIT Logo" className="h-10 w-10 rounded-lg object-contain" />
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold text-foreground">NIELIT Scheduler</h1>
              <p className="text-xs text-muted-foreground">Inderlok Campus</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            {conflictCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground">
                {conflictCount > 9 ? '9+' : conflictCount}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}