'use client';

import { useMemo, useState } from 'react';
import { useMySubjectChoices, useSubmitMySubjectChoices } from '@/features/subjectChoice/hooks';
import { getErrorMessage } from '@/shared/utils/apiError';
import SubjectSelectionHeader from './SubjectSelectionHeader';
import SubjectSelectionStatus from './SubjectSelectionStatus';
import CompulsorySubjectList from './CompulsorySubjectList';
import SubjectChoiceGroupCard from './SubjectChoiceGroupCard';
import SubjectRegistrationSummary from './SubjectRegistrationSummary';
import ConfirmRegistrationModal from './ConfirmRegistrationModal';

export default function SubjectSelectionScreen() {
  const query = useMySubjectChoices();
  const submit = useSubmitMySubjectChoices();
  const data = query.data;
  const [picked, setPicked] = useState<number[]>([]);
  const [message, setMessage] = useState('');
  const [confirming, setConfirming] = useState(false);

  // once registered, show what was saved; before that, what the student has ticked so far
  const selectedIds = useMemo(
    () => (data?.submitted ? data.selectedSubjectIds.filter((id) => !data.compulsorySubjects.some((s) => s.id === id)) : picked),
    [data, picked],
  );
  const toggle = (id: number) => setPicked((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]));
  const valid = !!data && data.groups.every((g) => g.subjects.filter((s) => selectedIds.includes(s.id)).length === g.requiredSelections);

  const register = async () => {
    if (!valid || !data || data.submitted) return;
    setMessage('');
    try {
      await submit.mutateAsync(selectedIds);
      setConfirming(false);
    } catch (error) {
      setConfirming(false);
      setMessage(getErrorMessage(error, 'Unable to register your subjects.'));
    }
  };

  if (query.isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-24 animate-pulse rounded-xl bg-white" />
        <div className="h-48 animate-pulse rounded-xl bg-white" />
      </div>
    );
  }
  if (query.isError || !data) {
    return (
      <div className="space-y-4">
        <SubjectSelectionHeader />
        <div className="rounded-xl border border-[#E6E9F0] bg-white p-6 text-[13px] text-[#5B6475]">
          Subject registration is not available yet. The school has not set the subjects for your current class.
        </div>
      </div>
    );
  }

  const chosenNames = data.groups.flatMap((g) => g.subjects.filter((s) => selectedIds.includes(s.id)).map((s) => s.name));

  return (
    <div className="space-y-4">
      <SubjectSelectionHeader sessionLabel={data.sessionLabel} className={data.className} compulsoryCount={data.compulsorySubjects.length} groupCount={data.groups.length} />
      {data.submitted && <SubjectSelectionStatus />}
      {message && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-[13px] text-red-700">{message}</p>}

      {/* subjects on the left (wider), live registration summary on the right; wraps on small screens */}
      <div className="flex flex-wrap items-start gap-4">
        <div className="min-w-0 space-y-4" style={{ flex: '2 1 460px' }}>
          <CompulsorySubjectList subjects={data.compulsorySubjects} />
          {data.groups.length === 0 && (
            <p className="rounded-xl border border-[#E6E9F0] bg-white p-5 text-[13px] text-[#5B6475]">This class has no optional subjects. Nothing else to choose.</p>
          )}
          {data.groups.map((group, index) => (
            <SubjectChoiceGroupCard key={group.id ?? index} group={group} step={index + 2} selectedIds={selectedIds} locked={data.submitted} onToggle={toggle} />
          ))}
        </div>
        <div className="min-w-0" style={{ flex: '1 1 280px' }}>
          <SubjectRegistrationSummary
            compulsory={data.compulsorySubjects}
            groups={data.groups}
            selectedIds={selectedIds}
            submitted={data.submitted}
            isValid={valid}
            isPending={submit.isPending}
            onRegister={() => setConfirming(true)}
          />
        </div>
      </div>

      {confirming && (
        <ConfirmRegistrationModal
          total={data.compulsorySubjects.length + chosenNames.length}
          optional={chosenNames}
          isPending={submit.isPending}
          onConfirm={register}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  );
}
