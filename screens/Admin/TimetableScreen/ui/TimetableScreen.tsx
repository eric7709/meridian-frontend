// screens/Admin/TimetableScreen/ui/TimetableScreen.tsx
'use client';

import { useMemo, useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import TimetableHeader from './TimetableHeader';
import TimetableSlotFormModal from './TimetableSlotFormModal';
import TimetableDayColumns from './TimetableDayColumns';
import { ClassRoom, DayOfWeek, TimetableSlotResponse } from '@/features';

// ───────────────────────────────────────────────────────────
// Dummy data — replace with API calls
// ───────────────────────────────────────────────────────────
const base = {
  createdAt: '2026-09-01T08:00:00',
  updatedAt: '2026-09-10T10:30:00',
  sessionId: 1,
  sessionLabel: '2026/2027',
};

const CLASSES: ClassRoom[] = [
  { ...base, id: 1, name: 'SS1 A', level: 'SS1', arm: 'A', formTeacherId: 11, formTeacherName: 'Mr. Eze' },
  { ...base, id: 2, name: 'SS1 B', level: 'SS1', arm: 'B', formTeacherId: 12, formTeacherName: 'Mrs. Okoro' },
  { ...base, id: 3, name: 'SS2 A', level: 'SS2', arm: 'A', formTeacherId: 13, formTeacherName: 'Mr. O. Adeyemi' },
  { ...base, id: 4, name: 'SS2 B', level: 'SS2', arm: 'B', formTeacherId: null, formTeacherName: null },
  { ...base, id: 5, name: 'SS3 A', level: 'SS3', arm: 'A', formTeacherId: 14, formTeacherName: 'Mrs. C. Belo' },
];

const SESSIONS = [
  { value: 's1', label: '2026/2027' },
  { value: 's2', label: '2025/2026' },
];

const TERMS = [
  { value: '1', label: 'First Term' },
  { value: '2', label: 'Second Term' },
  { value: '3', label: 'Third Term' },
];

const TEACHERS = [
  { value: 't1', label: 'Mr. O. Adeyemi' },
  { value: 't2', label: 'Mrs. C. Belo' },
  { value: 't3', label: 'Mr. Eze' },
  { value: 't4', label: 'Ms. Nwosu' },
  { value: 't5', label: 'Mrs. Okoro' },
  { value: 't6', label: 'Mr. Ibrahim' },
];

const ALL_SLOTS: TimetableSlotResponse[] = [
  { id: 1, dayOfWeek: 'MONDAY',    startTime: '08:00', endTime: '09:30', room: 'Room 12', assignmentId: 1, termId: 1, teacherName: 'Mr. O. Adeyemi', subjectName: 'Mathematics',   className: 'SS2 A' },
  { id: 2, dayOfWeek: 'MONDAY',    startTime: '10:00', endTime: '11:30', room: 'Room 12', assignmentId: 2, termId: 1, teacherName: 'Mr. O. Adeyemi', subjectName: 'Further Maths', className: 'SS2 A' },
  { id: 3, dayOfWeek: 'TUESDAY',   startTime: '08:00', endTime: '09:30', room: 'Room 12', assignmentId: 3, termId: 1, teacherName: 'Mrs. C. Belo',   subjectName: 'English',       className: 'SS2 A' },
  { id: 4, dayOfWeek: 'WEDNESDAY', startTime: '10:00', endTime: '11:30', room: 'Lab 2',   assignmentId: 4, termId: 1, teacherName: 'Mr. Eze',        subjectName: 'Physics',       className: 'SS2 B' },
  { id: 5, dayOfWeek: 'THURSDAY',  startTime: '08:00', endTime: '09:30', room: 'Room 07', assignmentId: 5, termId: 1, teacherName: 'Ms. Nwosu',      subjectName: 'Chemistry',     className: 'SS2 A' },
];

// ───────────────────────────────────────────────────────────
// Screen
// ───────────────────────────────────────────────────────────
export default function TimetableScreen() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // ── Read filters from URL (IDs only) ─────────────────────
  const selectedClassId   = Number(searchParams.get('class'))   || 3;
  const selectedSessionId = searchParams.get('session')         || 's1';
  const selectedTermId    = searchParams.get('term')            || '1';
  const selectedTeacherId = searchParams.get('teacher')         || '';

  // ── Write filters to URL ─────────────────────────────────
  const updateQueryParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === '') {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // ── Modal state (local, not URL) ─────────────────────────
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSlot, setEditingSlot] = useState<TimetableSlotResponse | null>(null);
  const [preselectedDay, setPreselectedDay] = useState<DayOfWeek | null>(null);

  const selectedClass = CLASSES.find((c) => c.id === selectedClassId)!;
  const selectedTeacher = TEACHERS.find((t) => t.value === selectedTeacherId);

  // ── Filter slots by class + term + (optional) teacher ───
  const slotsForClass = useMemo(() => {
    return ALL_SLOTS.filter((s) => {
      const matchesClass = s.className === selectedClass.name;
      const matchesTerm = String(s.termId) === selectedTermId;
      const matchesTeacher = !selectedTeacher || s.teacherName === selectedTeacher.label;
      // TODO: filter by session once TimetableSlotResponse carries sessionId
      return matchesClass && matchesTerm && matchesTeacher;
    });
  }, [selectedClass.name, selectedTermId, selectedTeacher]);

  // ── Modal handlers ──────────────────────────────────────
  const openCreateForDay = (day: DayOfWeek) => {
    setEditingSlot(null);
    setPreselectedDay(day);
    setIsModalOpen(true);
  };

  const openEdit = (slot: TimetableSlotResponse) => {
    setEditingSlot(slot);
    setPreselectedDay(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingSlot(null);
    setPreselectedDay(null);
  };

  return (
    <div className="min-h-full font-sans text-slate-800">
      <div className="space-y-4">
        <TimetableHeader
          classes={CLASSES}
          selectedClassId={selectedClassId}
          onClassChange={(id) => updateQueryParams('class', String(id))}
          sessions={SESSIONS}
          selectedSessionId={selectedSessionId}
          onSessionChange={(val) => updateQueryParams('session', val)}
          terms={TERMS}
          selectedTermId={selectedTermId}
          onTermChange={(val) => updateQueryParams('term', val)}
          teachers={TEACHERS}
          selectedTeacherId={selectedTeacherId}
          onTeacherChange={(val) => updateQueryParams('teacher', val)}
        />

        <div className="rounded-xl border border-[#E6E9F0] bg-white p-4 shadow-[0_2px_12px_rgba(20,33,61,0.04)]">
          <TimetableDayColumns
            slots={slotsForClass}
            onAddSlot={openCreateForDay}
            onEditSlot={openEdit}
          />
        </div>
      </div>

      {isModalOpen && (
        <TimetableSlotFormModal
          slot={editingSlot}
          preselectedDay={preselectedDay}
          termId={Number(selectedTermId)}
          selectedClassName={selectedClass.name}
          onClose={closeModal}
        />
      )}
    </div>
  );
}