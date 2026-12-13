import { RefreshCw } from 'lucide-react';
import { PanelState } from '../../shared/ui/Panel';
import { secondaryButton } from '../../shared/ui/PageHeader';

interface SubjectsErrorProps {
  message: string;
  onRetry: () => void;
}

export default function SubjectsError({ message, onRetry }: SubjectsErrorProps) {
  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-white shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
      <PanelState kind="error" title="Could not load your subjects" message={message} />
      <div className="flex justify-center pb-8">
        <button type="button" onClick={onRetry} className={secondaryButton}>
          <RefreshCw size={14} aria-hidden="true" />
          Try again
        </button>
      </div>
    </div>
  );
}
