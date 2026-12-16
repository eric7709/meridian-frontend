'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { useSearchClassRooms } from '@/features/classroom/hooks/useSearchClassRooms';
import { useSearchSubjects } from '@/features/subject/hooks/useSearchSubjects';
import { useClassSubjectConfig, useSaveClassSubjectConfig } from '@/features/subjectChoice/hooks';
import type { SubjectChoiceGroup } from '@/features/subjectChoice/types';
import { getErrorMessage } from '@/shared/utils/apiError';
import ClassSubjectSetupHeader from './ClassSubjectSetupHeader';
import ClassSubjectClassSelector from './ClassSubjectClassSelector';
import CompulsorySubjectsPanel from './CompulsorySubjectsPanel';
import OptionalSubjectGroupsEditor from './OptionalSubjectGroupsEditor';
import ClassSubjectSetupActions from './ClassSubjectSetupActions';
import ClassSubjectStats from './ClassSubjectStats';
import StudentPreview from './StudentPreview';
import { cardStyle } from '../utils/ui';
import type { DraftSubjectGroup } from '../utils/types';

const snapshot = (compulsoryIds: number[], groups: DraftSubjectGroup[]) =>
  JSON.stringify({
    c: [...compulsoryIds].sort((a, b) => a - b),
    g: groups.map((g) => ({ n: g.name, r: g.requiredSelections, s: [...g.subjectIds].sort((a, b) => a - b) })),
  });

export default function ClassSubjectSetupScreen() {
  const search = useSearchParams();
  const [pickedClassId, setPickedClassId] = useState<number | undefined>(Number(search.get('classId')) || undefined);
  const [compulsoryIds, setCompulsoryIds] = useState<number[]>([]);
  const [groups, setGroups] = useState<DraftSubjectGroup[]>([]);
  const [saved, setSaved] = useState(snapshot([], []));

  const classes = useSearchClassRooms({ page: 1, limit: 100 });
  const classList = classes.data?.data ?? [];
  // The first class is selected until another is picked.
  const classId = pickedClassId ?? classList.find((c) => c.id != null)?.id;
  const subjects = useSearchSubjects({ page: 0, limit: 200 });
  const config = useClassSubjectConfig(classId);
  const save = useSaveClassSubjectConfig();
  const subjectRows = subjects.data?.data ?? [];

  useEffect(() => {
    if (!config.data) return;
    const ids = config.data.compulsorySubjects.map((x) => x.id);
    const loaded = config.data.groups.map((g: SubjectChoiceGroup) => ({ name: g.name, requiredSelections: g.requiredSelections, subjectIds: g.subjects.map((x) => x.id) }));
    setCompulsoryIds(ids);
    setGroups(loaded);
    setSaved(snapshot(ids, loaded));
  }, [config.data]);

  const dirty = snapshot(compulsoryIds, groups) !== saved;
  const inGroups = useMemo(() => new Set(groups.flatMap((g) => g.subjectIds)), [groups]);
  const compulsorySet = useMemo(() => new Set(compulsoryIds), [compulsoryIds]);

  const clampGroups = (list: DraftSubjectGroup[]) =>
    list.map((g) => ({ ...g, requiredSelections: Math.max(1, Math.min(Math.max(1, g.subjectIds.length), g.requiredSelections)) }));

  const newGroup = (n: number): DraftSubjectGroup => ({ name: `Choice group ${n}`, requiredSelections: 1, subjectIds: [] });

  const toggleCompulsory = (id: number) => setCompulsoryIds((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]));
  const selectAllCompulsory = () => setCompulsoryIds((old) => {
    const free = subjectRows.map((s) => s.id).filter((id): id is number => id != null && !inGroups.has(id));
    return Array.from(new Set([...old, ...free]));
  });
  const toggleGroupSubject = (index: number, id: number) => setGroups((old) => clampGroups(old.map((g, i) => (i !== index ? g : { ...g, subjectIds: g.subjectIds.includes(id) ? g.subjectIds.filter((x) => x !== id) : [...g.subjectIds, id] }))));

  const saveConfig = async () => {
    if (!classId) return;
    try {
      await save.mutateAsync({ classId, payload: { compulsorySubjectIds: compulsoryIds, groups } });
      toast.success('Class subject structure saved.');
    } catch (error) {
      toast.error(getErrorMessage(error, 'Unable to save the class subject structure.'));
    }
  };

  return (
    <div className="space-y-4 pb-2">
      <ClassSubjectSetupHeader className={classList.find((c) => c.id === classId)?.name} />
      <ClassSubjectClassSelector value={classId} classes={classList} isLoading={classes.isPending} onChange={(id) => setPickedClassId(id)} />

      {classes.isPending && <div className="h-40 animate-pulse rounded-xl bg-white" />}
      {!classes.isPending && classList.length === 0 && (
        <p style={cardStyle} className="rounded-xl bg-white p-6 text-[13px] text-[#5B6475]">There are no classes yet. Create a class first, then set its subjects here.</p>
      )}
      {subjects.isError && <p role="alert" className="text-[12px] text-red-600">Unable to load subjects. Please refresh and try again.</p>}

      {classId && (
        <>
          <ClassSubjectStats total={subjectRows.length} compulsory={compulsoryIds.length} optional={inGroups.size} notOffered={Math.max(0, subjectRows.length - compulsoryIds.length - inGroups.size)} />

          <CompulsorySubjectsPanel subjects={subjectRows} selectedIds={compulsoryIds} unavailableIds={inGroups} onToggle={toggleCompulsory} onSelectAll={selectAllCompulsory} onClear={() => setCompulsoryIds([])} />
          <OptionalSubjectGroupsEditor
            groups={groups}
            subjects={subjectRows}
            selectedIds={compulsorySet}
            onAdd={() => setGroups((old) => [...old, newGroup(old.length + 1)])}
            onRemove={(i) => setGroups((old) => old.filter((_, index) => index !== i))}
            onNameChange={(i, name) => setGroups((old) => old.map((g, index) => (index === i ? { ...g, name } : g)))}
            onRequiredChange={(i, count) => setGroups((old) => clampGroups(old.map((g, index) => (index === i ? { ...g, requiredSelections: count } : g))))}
            onToggleSubject={toggleGroupSubject}
          />
          <StudentPreview subjects={subjectRows} compulsoryIds={compulsoryIds} groups={groups} />
          <ClassSubjectSetupActions dirty={dirty} isPending={save.isPending} onSave={() => void saveConfig()} />
        </>
      )}
    </div>
  );
}
