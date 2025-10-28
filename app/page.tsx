import Presentation from '@/components/Presentation';
import { EditProvider } from '@/context/EditContext';
import { SlideActionsProvider } from '@/context/SlideActionsContext';
import EditModeToggle from '@/components/EditModeToggle';

export default function Home() {
  return (
    <EditProvider>
      <SlideActionsProvider>
        <EditModeToggle />
        <Presentation />
      </SlideActionsProvider>
    </EditProvider>
  );
}
