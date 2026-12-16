'use client';

import type { ReactNode } from 'react';
import { Building2, Mail, MapPin, Phone, UserRound } from 'lucide-react';
import Modal from '@/shared/ui/Modal';
import type { BranchRecord } from '@/features/branch';

const Row = ({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) => (
  <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3">
    <span className="mt-0.5 shrink-0 text-[#2F5BEA]">{icon}</span>
    <div className="min-w-0">
      <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</dt>
      <dd className="mt-0.5 break-words text-[13px] font-semibold text-slate-800">{children}</dd>
    </div>
  </div>
);

const text = (value?: string | null) => value?.trim() || 'Not provided';

/** Read-only view of everything stored for a branch, including the full address. */
export default function BranchDetailsModal({ branch, onClose }: { branch: BranchRecord; onClose: () => void }) {
  return (
    <Modal
      title={branch.name}
      description={branch.code ? `Branch code ${branch.code}` : 'Branch details'}
      size="lg"
      onClose={onClose}
      footer={
        <button type="button" onClick={onClose} className="rounded-lg border border-[#E6E9F0] bg-white px-3.5 py-2 text-[12px] font-semibold text-[#14213D] transition hover:bg-slate-50">
          Close
        </button>
      }
    >
      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Row icon={<Building2 size={15} />} label="Status">
          <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${branch.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
            {branch.active ? 'Active' : 'Inactive'}
          </span>
        </Row>
        <Row icon={<UserRound size={15} />} label="Principal">{branch.principalName || 'Not assigned'}</Row>
        <Row icon={<Phone size={15} />} label="Phone">{text(branch.phone)}</Row>
        <Row icon={<Mail size={15} />} label="Email">{text(branch.email)}</Row>
        <div className="sm:col-span-2">
          <Row icon={<MapPin size={15} />} label="Address">{text(branch.address)}</Row>
        </div>
        <Row icon={<MapPin size={15} />} label="City">{text(branch.city)}</Row>
        <Row icon={<MapPin size={15} />} label="State">{text(branch.state)}</Row>
        <Row icon={<MapPin size={15} />} label="Country">{text(branch.country)}</Row>
      </dl>
    </Modal>
  );
}
