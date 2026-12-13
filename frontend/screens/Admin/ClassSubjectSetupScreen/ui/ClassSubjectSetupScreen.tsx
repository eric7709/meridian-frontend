'use client';
import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { useSearchClassRooms } from '@/features/classroom/hooks/useSearchClassRooms';
import { useSearchSubjects } from '@/features/subject/hooks/useSearchSubjects';
import { useClassSubjectConfig, useSaveClassSubjectConfig } from '@/features/subjectChoice/hooks';
import type { SubjectChoiceGroup } from '@/features/subjectChoice/types';
import ClassSubjectSetupHeader from './ClassSubjectSetupHeader';
import ClassSubjectClassSelector from './ClassSubjectClassSelector';
import CompulsorySubjectsPanel from './CompulsorySubjectsPanel';
import OptionalSubjectGroupsEditor, { type DraftSubjectGroup } from './OptionalSubjectGroupsEditor';
import ClassSubjectSetupActions from './ClassSubjectSetupActions';
export default function ClassSubjectSetupScreen() {
 const search=useSearchParams(); const [pickedClassId,setPickedClassId]=useState<number|undefined>(Number(search.get('classId'))||undefined); const [compulsoryIds,setCompulsoryIds]=useState<number[]>([]); const [groups,setGroups]=useState<DraftSubjectGroup[]>([]); const [message,setMessage]=useState('');
 const classes=useSearchClassRooms({page:1,limit:100});const classList=classes.data?.data??[];const classId=pickedClassId??classList.find(c=>c.id!=null)?.id; // first class is selected until another is picked
 const subjects=useSearchSubjects({page:0,limit:200}); const config=useClassSubjectConfig(classId); const save=useSaveClassSubjectConfig();
 const subjectRows=subjects.data?.data??[];
 useEffect(()=>{ if(!config.data)return; setCompulsoryIds(config.data.compulsorySubjects.map(x=>x.id)); setGroups(config.data.groups.map((g:SubjectChoiceGroup)=>({name:g.name,requiredSelections:g.requiredSelections,subjectIds:g.subjects.map(x=>x.id)}))); },[config.data]);
 const selected=useMemo(()=>new Set([...compulsoryIds,...groups.flatMap(g=>g.subjectIds)]),[compulsoryIds,groups]);
 const toggleCompulsory=(id:number)=>setCompulsoryIds(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
 const toggleGroupSubject=(index:number,id:number)=>setGroups(old=>old.map((g,i)=>i!==index?g:{...g,subjectIds:g.subjectIds.includes(id)?g.subjectIds.filter(x=>x!==id):[...g.subjectIds,id]}));
 const saveConfig=async()=>{if(!classId)return;setMessage('');try{await save.mutateAsync({classId,payload:{compulsorySubjectIds:compulsoryIds,groups}});setMessage('Class subject structure saved successfully.');}catch(e:any){setMessage(e?.response?.data?.message||'Unable to save the class subject structure.');}};
 return <div className="space-y-5"><ClassSubjectSetupHeader className={classList.find(c=>c.id===classId)?.name}/><ClassSubjectClassSelector value={classId} classes={classList} isLoading={classes.isPending} onChange={id=>{setPickedClassId(id);setMessage('');}}/>{classes.isPending&&<div className="h-40 animate-pulse rounded-xl bg-white"/>}{!classes.isPending&&classList.length===0&&<p className="rounded-xl border border-[#E6E9F0] bg-white p-6 text-[13px] text-[#5B6475]">There are no classes yet. Create a class first, then set its subjects here.</p>}{classId&&<><CompulsorySubjectsPanel subjects={subjectRows} selectedIds={compulsoryIds} unavailableIds={new Set(groups.flatMap(g=>g.subjectIds))} onToggle={toggleCompulsory}/><OptionalSubjectGroupsEditor groups={groups} subjects={subjectRows} selectedIds={new Set(compulsoryIds)} onAdd={()=>setGroups(old=>[...old,{name:`Choice group ${old.length+1}`,requiredSelections:1,subjectIds:[]}])} onRemove={i=>setGroups(old=>old.filter((_,index)=>index!==i))} onNameChange={(i,name)=>setGroups(old=>old.map((g,index)=>index===i?{...g,name}:g))} onRequiredChange={(i,count)=>setGroups(old=>old.map((g,index)=>index===i?{...g,requiredSelections:Math.max(1,Math.min(g.subjectIds.length||1,count))}:g))} onToggleSubject={toggleGroupSubject}/><ClassSubjectSetupActions message={message} isPending={save.isPending} onSave={saveConfig}/></>}{config.isLoading&&<p className="text-[13px] text-[#8A94A6]">Loading class configuration...</p>}{subjects.isError&&<p className="text-[12px] text-red-600">Unable to load subjects. Please refresh and try again.</p>}</div>;
}
