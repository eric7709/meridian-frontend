'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { useParams } from 'next/navigation';
import { ArrowLeft, Mail, Phone, MapPin, GraduationCap, CalendarDays, UserRound, Users, Pencil } from 'lucide-react';
import { useGetStudent } from '@/features/student/hooks/useGetStudent';

const value = (v?: string | number | null) => v === undefined || v === null || v === '' ? 'Not provided' : String(v);
const Field = ({ label, children }: { label: string; children: ReactNode }) => <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3"><p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</p><div className="mt-1 text-sm font-semibold text-slate-800">{children}</div></div>;

export default function StudentViewScreen() {
  const params = useParams<{ id: string }>();
  const studentId = Number(params.id);
  const { data, isPending, isError } = useGetStudent(Number.isFinite(studentId) ? studentId : undefined);
  if (isPending) return <div className="rounded-2xl border bg-white p-10 text-center text-sm text-slate-500">Loading student profile…</div>;
  if (isError || !data) return <div className="rounded-2xl border bg-white p-10 text-center"><p className="font-semibold text-slate-800">Student record unavailable</p><Link href="/admin/students" className="mt-3 inline-flex text-sm font-semibold text-blue-600">Back to students</Link></div>;
  const name = data.userFullName || 'Student';
  return <div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <Link href="/admin/students" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-blue-600"><ArrowLeft size={14}/> Back to Student Directory</Link>
      <Link href={`/admin/students/${studentId}/edit`} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-blue-700"><Pencil size={14}/> Edit details</Link>
    </div>
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="px-6 text-white" style={{ background: 'linear-gradient(135deg, #102A68 0%, #1745A5 55%, #2563EB 100%)', paddingTop: 48, paddingBottom: 48 }}>
        <div className="flex flex-wrap items-center gap-5"><div className="flex shrink-0 items-center justify-center overflow-hidden rounded-full font-extrabold shadow-2xl" style={{ width: 176, height: 176, minWidth: 176, borderRadius: '50%', border: '6px solid #fff', background: '#EAF0FF', color: '#1745A5', fontSize: 56, boxShadow: '0 0 0 8px rgba(255,255,255,0.22), 0 18px 40px rgba(0,0,0,0.25)' }}>{data.imageUrl ? <img src={data.imageUrl} alt={`${name} student photo`} className="h-full w-full rounded-full object-cover" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}/> : name.split(' ').map(x=>x[0]).join('').slice(0,2)}</div><div className="min-w-0 flex-1"><p className="text-xs font-semibold uppercase tracking-widest text-blue-100">Student Profile</p><h1 className="mt-1 text-2xl font-extrabold">{name}</h1><p className="mt-1 text-xs text-blue-100">{value(data.studentNo)} · {value(data.currentClassName)}</p></div><span className="rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider">{data.status || 'Unknown status'}</span></div>
      </div>
      <div className="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-5"><Field label="Student ID">{value(data.studentNo)}</Field><Field label="Branch">{value(data.branchName)}</Field><Field label="Class">{value(data.currentClassName)}</Field><Field label="Department">{value(data.departmentName)}</Field><Field label="Admission Year">{value(data.admissionYear)}</Field></div>
    </section>
    <div className="grid gap-5 xl:grid-cols-2">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="mb-4 flex items-center gap-2"><UserRound size={17} className="text-blue-600"/><h2 className="font-bold text-slate-900">Personal Information</h2></div><div className="grid gap-3 sm:grid-cols-2"><Field label="Gender">{value(data.gender)}</Field><Field label="Date of Birth">{data.dob ? new Date(`${data.dob}T00:00:00`).toLocaleDateString('en-GB') : 'Not provided'}</Field><Field label="Email"><span className="inline-flex items-center gap-2"><Mail size={13}/>{value(data.userEmail)}</span></Field><Field label="Phone"><span className="inline-flex items-center gap-2"><Phone size={13}/>{value(data.phone)}</span></Field><Field label="Religion">{value(data.religion)}</Field><Field label="State of Origin">{value(data.stateOfOrigin)}</Field><Field label="LGA">{value(data.lgaOfOrigin)}</Field><Field label="Hometown">{value(data.hometown)}</Field><Field label="Place of Birth">{value(data.placeOfBirth)}</Field><Field label="State of Residence">{value(data.residentialState)}</Field><Field label="LGA of Residence">{value(data.residentialLga)}</Field><Field label="City / Town of Residence">{value(data.residentialCity)}</Field><Field label="Home Address"><span className="inline-flex items-center gap-2"><MapPin size={13}/>{value(data.homeAddress)}</span></Field></div></section>
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="mb-4 flex items-center gap-2"><Users size={17} className="text-blue-600"/><h2 className="font-bold text-slate-900">Parents & Guardians</h2></div>{data.guardians?.length ? <div className="space-y-3">{data.guardians.map((g,i)=><div key={g.id ?? i} className="rounded-xl border border-slate-100 p-3"><div className="flex items-center justify-between gap-2"><p className="font-semibold text-slate-800">{value(g.fullName)}</p><span className="rounded-full bg-blue-50 px-2 py-1 text-[10px] font-bold text-blue-700">{value(g.title)}</span></div><p className="mt-1 text-xs text-slate-500">{value(g.phone)} · {value(g.email)}</p></div>)}</div> : <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">No guardian details recorded.</p>}<div className="mt-5 flex items-center gap-2 text-xs text-slate-400"><GraduationCap size={14}/> {value(data.previousSchool)} <span>·</span><CalendarDays size={14}/> Added {data.createdAt ? new Date(data.createdAt).toLocaleDateString('en-GB') : 'date unavailable'}</div></section>
    </div>
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><h2 className="mb-3 font-bold text-slate-900">Health & Additional Notes</h2><div className="grid gap-3 sm:grid-cols-3"><Field label="Blood Group">{value(data.bloodGroup)}</Field><Field label="Genotype">{value(data.genotype)}</Field><Field label="Medical Notes">{value(data.medicalNotes)}</Field></div></section>
  </div>;
}
