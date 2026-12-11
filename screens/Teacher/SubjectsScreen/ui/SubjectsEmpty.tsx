import { BookOpen } from 'lucide-react';
import { PanelState } from '../../shared/ui/Panel';

export default function SubjectsEmpty() {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <PanelState
        kind="empty"
        icon={BookOpen}
        title="No subjects assigned yet"
        message="Subjects you teach this term will appear here once the school assigns them to you."
      />
    </div>
  );
}
