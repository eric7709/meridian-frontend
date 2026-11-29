import Button from '@/shared/ui/Button';

interface SubjectsErrorProps {
  message: string;
  onRetry: () => void;
}

export default function SubjectsError({ message, onRetry }: SubjectsErrorProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-4 rounded-2xl border border-[#F4C7C3] bg-[#FDECEA] p-6"
    >
      <div>
        <p className="font-semibold text-[#B42318]">Could not load your subjects</p>
        <p className="mt-1 text-sm text-[#B42318]">{message}</p>
      </div>
      <Button variant="secondary" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}
