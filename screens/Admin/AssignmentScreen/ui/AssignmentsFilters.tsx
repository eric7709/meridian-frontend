'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchAcademicSessions } from '@/features/academicSession/hooks';
import { useSearchClassRooms } from '@/features/classroom/hooks';
import { useSearchStaff } from '@/features/staff/hooks';
import { useBranchChoice } from '@/features/branch';
import SearchableSelect from '@/shared/ui/SearchableSelect';

const PAGE_SIZE = 10;

const buildClassLabel = (name?: string, arm?: string) => {
 const compactName = (name || '').trim().replace(/\s+/g, ' ');
 const compactArm = (arm || '').trim().replace(/\s+/g, ' ');
 if (!compactArm) return compactName;
 const base = compactName.toUpperCase().endsWith(compactArm.toUpperCase())
  ? compactName.slice(0, -compactArm.length)
  : compactName;
 return `${base.trimEnd()} ${compactArm}`;
};

const formatClassLabel = (value?: string) => value ? value.replace(/^(.+?\d)\s*([A-Za-z]+)$/, '$1 $2') : 'Class';

export default function AssignmentsFilters({sessionId,onSessionChange,classRoomId,onClassChange,teacherId,onTeacherChange}:{sessionId?:number;onSessionChange:(v:string)=>void;classRoomId?:number;onClassChange:(v:string)=>void;teacherId?:number;onTeacherChange:(v:string)=>void}) {
 const branch = useBranchChoice();
 const [classSearch, setClassSearch] = useState('');
 const [teacherSearch, setTeacherSearch] = useState('');
 const [classPage, setClassPage] = useState(1);
 const [teacherPage, setTeacherPage] = useState(1);
 const [selectedClassLabel, setSelectedClassLabel] = useState('');
 const [selectedTeacherLabel, setSelectedTeacherLabel] = useState('');
 const [selectedSessionLabel, setSelectedSessionLabel] = useState('');
 const [sessionSearch, setSessionSearch] = useState('');
 const [sessionPage, setSessionPage] = useState(1);
 const sessions = useSearchAcademicSessions({search:sessionSearch || undefined,page:sessionPage,limit:PAGE_SIZE});
 const scope = branch.isSuperAdmin
  ? { branchId: branch.branchId || null, enabled: true }
  : { branchId: branch.branchId || null, enabled: Boolean(branch.branchId) };
 const classes = useSearchClassRooms({search:classSearch || undefined,page:classPage,limit:PAGE_SIZE,sortBy:'name',sortDirection:'asc'},scope);
 const teachers = useSearchStaff({search:teacherSearch || undefined,staffRole:'TEACHER',page:teacherPage,limit:PAGE_SIZE},scope);
 const classOptions = useMemo(() => (classes.data?.data ?? []).filter(x=>x.id).map(x=>({value:String(x.id),label:formatClassLabel(x.classKey || buildClassLabel(x.name, x.arm))})),[classes.data]);
 const teacherOptions = useMemo(() => (teachers.data?.data ?? []).filter(x=>x.id).map(x=>({value:String(x.id),label:x.userFullName || x.staffNo || `Teacher ${x.id}`})),[teachers.data]);
 const sessionOptions = useMemo(() => (sessions.data?.data ?? []).filter(x=>x.id).map(x=>({value:String(x.id),label:x.label || `Session ${x.id}`})),[sessions.data]);
 useEffect(()=>{setClassPage(1)},[classSearch]);
 useEffect(()=>{setTeacherPage(1)},[teacherSearch]);
 useEffect(()=>{setSessionPage(1)},[sessionSearch]);
 useEffect(()=>{if(!sessionId){setSelectedSessionLabel('');return;} const found=sessionOptions.find(x=>x.value===String(sessionId)); if(found)setSelectedSessionLabel(found.label)},[sessionId,sessionOptions]);
 useEffect(()=>{if(!classRoomId){setSelectedClassLabel('');return;} const found=classOptions.find(x=>x.value===String(classRoomId)); if(found)setSelectedClassLabel(found.label)},[classRoomId,classOptions]);
 useEffect(()=>{if(!teacherId){setSelectedTeacherLabel('');return;} const found=teacherOptions.find(x=>x.value===String(teacherId)); if(found)setSelectedTeacherLabel(found.label)},[teacherId,teacherOptions]);
 return <div className="flex flex-col gap-3 border-b border-[#E6E9F0] bg-[#F8F9FA] p-4 sm:flex-row sm:flex-wrap sm:items-end">
  <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
   <div className="min-w-[190px]"><SearchableSelect label="Academic session" options={sessionOptions} value={sessionId?String(sessionId):''} selectedText={selectedSessionLabel} onChange={v=>{const option=sessionOptions.find(x=>x.value===v);setSelectedSessionLabel(option?.label || '');onSessionChange(v)}} onSearch={setSessionSearch} page={sessionPage} totalPages={sessions.data?.totalPages ?? 1} onPageChange={setSessionPage} placeholder="All sessions" clearLabel="All sessions" searchPlaceholder="Search academic session..." /></div>
   <div className="min-w-[190px]"><SearchableSelect label="Class" options={classOptions} value={classRoomId?String(classRoomId):''} selectedText={selectedClassLabel} onChange={v=>{const option=classOptions.find(x=>x.value===v);setSelectedClassLabel(option?.label || '');onClassChange(v)}} onSearch={setClassSearch} page={classPage} totalPages={classes.data?.totalPages ?? 1} onPageChange={setClassPage} placeholder="All classes" clearLabel="All classes" searchPlaceholder="Search class e.g. SS3A" /></div>
   <div className="min-w-[190px]"><SearchableSelect label="Teacher" options={teacherOptions} value={teacherId?String(teacherId):''} selectedText={selectedTeacherLabel} onChange={v=>{const option=teacherOptions.find(x=>x.value===v);setSelectedTeacherLabel(option?.label || '');onTeacherChange(v)}} onSearch={setTeacherSearch} page={teacherPage} totalPages={teachers.data?.totalPages ?? 1} onPageChange={setTeacherPage} placeholder="All teachers" clearLabel="All teachers" searchPlaceholder="Search teacher name or staff no." /></div>
  </div>
 </div>;
}
