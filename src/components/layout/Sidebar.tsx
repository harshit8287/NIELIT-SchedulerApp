import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Calendar, 
  Users, 
  Building2, 
  BookOpen,
  AlertTriangle,
  FileSpreadsheet,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSchedule } from '@/context/ScheduleContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeView: string;
  onViewChange: (view: string) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'schedule', label: 'Schedule View', icon: Calendar },
  { id: 'import', label: 'Create Schedule', icon: FileSpreadsheet },
  { id: 'batches', label: 'Batches', icon: BookOpen },
  { id: 'faculty', label: 'Faculty', icon: Users },
  { id: 'rooms', label: 'Rooms & Labs', icon: Building2 },
  { id: 'conflicts', label: 'Conflicts', icon: AlertTriangle },
];

export function Sidebar({ isOpen, onClose, activeView, onViewChange }: SidebarProps) {
  const { conflicts } = useSchedule();
  const conflictCount = conflicts.length;
  return (

    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-full w-64 transform border-r bg-sidebar transition-transform duration-300 ease-in-out md:relative md:translate-x-0 md:h-auto md:min-h-screen md:self-stretch",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4 md:hidden">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary">
              <FileSpreadsheet className="h-5 w-5 text-sidebar-primary-foreground" />
            </div>
            <span className="font-semibold text-sidebar-foreground">NIELIT</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="hidden h-16 items-center gap-3 border-b border-sidebar-border px-4 md:flex">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary">
            <FileSpreadsheet className="h-5 w-5 text-sidebar-primary-foreground" />
          </div>
          <div>
            <span className="font-semibold text-sidebar-foreground">NIELIT</span>
            <p className="text-xs text-sidebar-foreground/60">Scheduling System</p>
          </div>
        </div>

        <div className="flex h-[calc(100%-4rem)] flex-col justify-between">
          <nav className="flex flex-col gap-1 p-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onViewChange(item.id);
                    onClose();
                  }}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                  {item.id === 'conflicts' && conflictCount > 0 && (
                    <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[10px] text-destructive-foreground">
                      {conflictCount > 9 ? '9+' : conflictCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="p-3">
            <div className="rounded-lg border border-sidebar-border bg-sidebar-accent/50 p-3">
              <p className="text-xs font-medium text-sidebar-foreground">Quick Stats</p>
              <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <p className="text-sidebar-foreground/60">Active Batches</p>
                  <p className="font-semibold text-sidebar-primary">4</p>
                </div>
                <div>
                  <p className="text-sidebar-foreground/60">Sessions Today</p>
                  <p className="font-semibold text-sidebar-primary">12</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}