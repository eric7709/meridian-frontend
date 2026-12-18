'use client';

import { useState, type FormEvent } from 'react';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import Modal from '@/shared/ui/Modal';
import { getErrorMessage } from '@/shared/utils/apiError';
import { useBranchManagement } from '@/features/branch';
import { useSearchClassRooms } from '@/features/classroom';
import { useTransferStaff, useTransferStudents } from '@/features/transfer';
import type { TransferPerson, TransferTab } from '../utils';

const field =
  'h-10 w-full rounded-lg border border-[#E6E9F0] bg-white px-3 text-[13px] outline-none focus:border-[#2F5BEA] disabled:bg-slate-50';

interface TransferModalProps {
  tab: TransferTab;
  people: TransferPerson[];
  onClose: () => void;
  onTransferred: () => void;
}

export default function TransferModal({ tab, people, onClose, onTransferred }: TransferModalProps) {
  const [branchId, setBranchId] = useState('');
  const [classId, setClassId] = useState('');
  const isStudents = tab === 'students';

  const branches = useBranchManagement();
  const classes = useSearchClassRooms(
    { limit: 200 },
    { branchId, enabled: isStudents && Boolean(branchId) },
  );
  const transferStudents = useTransferStudents();
  const transferStaff = useTransferStaff();
  const isSaving = transferStudents.isPending || transferStaff.isPending;

  // Offer every branch that would move at least one person; anyone already there stays put.
  const destinations = (branches.data ?? []).filter(
    (branch) => branch.active !== false && people.some((person) => person.branchId !== branch.id),
  );
  const moving = people.filter((person) => person.branchId !== Number(branchId));
  const currentBranch = (person: TransferPerson) =>
    person.branchName ?? branches.data?.find((branch) => branch.id === person.branchId)?.name ?? '—';
  const rooms = classes.data?.data ?? [];

  const handleTransfer = async (event: FormEvent) => {
    event.preventDefault();
    if (isSaving || !branchId || (isStudents && !classId)) return;
    const ids = moving.map((person) => person.id);
    try {
      const result = isStudents
        ? await transferStudents.mutateAsync({ studentIds: ids, toBranchId: Number(branchId), toClassId: Number(classId) })
        : await transferStaff.mutateAsync({ staffIds: ids, toBranchId: Number(branchId) });
      toast.success(`${result.transferred} ${result.transferred === 1 ? 'person' : 'people'} transferred.`);
      result.notes.forEach((note) => toast.warning(note, { duration: 10000 }));
      onTransferred();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Could not complete the transfer.'));
    }
  };

  return (
    <Modal
      size="lg"
      title={isStudents ? 'Transfer students' : 'Transfer staff'}
      description={
        isStudents
          ? 'Their records move with them. They leave their current class and any prefect or captain post, this session’s subject choices start again, and they will need to sign in again.'
          : 'They leave their form teacher role and this session’s teaching assignments, and will need to sign in again.'
      }
      onClose={() => !isSaving && onClose()}
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="rounded-lg border px-4 py-2 text-xs font-semibold"
          >
            Cancel
          </button>
          <button
            form="transfer-form"
            disabled={isSaving || !branchId || (isStudents && !classId)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2F5BEA] px-4 py-2 text-xs font-bold text-white disabled:opacity-60"
          >
            {isSaving && <Loader2 size={13} className="animate-spin" />}
            {isSaving ? 'Transferring…' : 'Transfer'}
          </button>
        </>
      }
    >
      <form id="transfer-form" onSubmit={handleTransfer} className="grid gap-3">
        <p className="text-[11px] font-semibold text-[#5B6475]">
          {people.length} {isStudents ? (people.length === 1 ? 'student' : 'students') : 'staff'} selected
        </p>
        {/* globals.css hides scrollbars; show this one so a long selection is visibly scrollable. */}
        <div
          tabIndex={0}
          style={{ maxHeight: 224, scrollbarWidth: 'thin' }}
          className="overflow-y-auto rounded-lg border border-[#E6E9F0]"
        >
          <table className="w-full table-fixed text-left text-[12px]">
            <thead className="sticky top-0 bg-[#F8F9FA] text-[10px] font-bold uppercase tracking-wider text-[#8A94A6]">
              <tr>
                <th className="px-3 py-2">Name</th>
                <th className="w-[28%] px-3 py-2">{isStudents ? 'Class' : 'Role'}</th>
                <th className="w-[30%] px-3 py-2">Current branch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0F2F5]">
              {people.map((person) => (
                <tr key={person.id}>
                  <td className="px-3 py-2">
                    <p className="truncate font-semibold text-[#14213D]">{person.name}</p>
                    <p className="truncate text-[11px] text-[#8A94A6]">{person.number}</p>
                  </td>
                  <td className="truncate px-3 py-2 text-[#5B6475]">{person.detail}</td>
                  <td className="px-3 py-2 text-[#5B6475]">
                    <p className="truncate">{currentBranch(person)}</p>
                    {branchId && person.branchId === Number(branchId) && (
                      <p className="text-[11px] text-[#8A94A6]">Already there</p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <label className="grid gap-1 text-[11px] font-semibold text-[#5B6475]">
          Destination branch
          <select
            required
            value={branchId}
            onChange={(e) => {
              setBranchId(e.target.value);
              setClassId('');
            }}
            className={field}
          >
            <option value="">{branches.isPending ? 'Loading branches…' : 'Select a branch'}</option>
            {destinations.map((branch) => (
              <option key={branch.id} value={branch.id}>
                {branch.name}
              </option>
            ))}
          </select>
        </label>
        {isStudents && (
          <label className="grid gap-1 text-[11px] font-semibold text-[#5B6475]">
            Destination class
            <select
              required
              value={classId}
              disabled={!branchId || classes.isFetching}
              onChange={(e) => setClassId(e.target.value)}
              className={field}
            >
              <option value="">{classes.isFetching ? 'Loading classes…' : 'Select a class'}</option>
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name}
                </option>
              ))}
            </select>
            {branchId && !classes.isFetching && rooms.length === 0 && (
              <span className="text-[#C62828]">This branch has no classes yet. Add one before transferring students.</span>
            )}
          </label>
        )}
      </form>
    </Modal>
  );
}
