import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { Dashboard } from '@/components/dashboard/Dashboard';
import { ScheduleGrid } from '@/components/schedule/ScheduleGrid';
import { ScheduleCreator } from '@/components/schedule/ScheduleCreator';
import { BatchList } from '@/components/resources/BatchList';
import { FacultyList } from '@/components/resources/FacultyList';
import { RoomList } from '@/components/resources/RoomList';
import { ConflictList } from '@/components/conflicts/ConflictList';
import { ScheduleProvider } from '@/context/ScheduleContext';

export default function Index() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('dashboard');
  const [editEntryId, setEditEntryId] = useState<string | null>(null);

  const handleResolve = (entryId: string) => {
    setEditEntryId(entryId);
    setActiveView('import');
  };

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'schedule':
        return <ScheduleGrid />;
      case 'import':
        return (
          <ScheduleCreator
            editEntryId={editEntryId}
            onEditHandled={() => setEditEntryId(null)}
          />
        );
      case 'batches':
        return <BatchList />;
      case 'faculty':
        return <FacultyList />;
      case 'rooms':
        return <RoomList />;
      case 'conflicts':
        return <ConflictList onResolve={handleResolve} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ScheduleProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeView={activeView}
          onViewChange={setActiveView}
        />

        <div className="flex flex-1 flex-col">
          <Header onMenuToggle={() => setSidebarOpen(true)} />

          <main className="flex-1 overflow-auto p-4 md:p-6">
            <div className="mx-auto max-w-7xl">{renderContent()}</div>
          </main>
        </div>
      </div>
    </ScheduleProvider>
  );
}
