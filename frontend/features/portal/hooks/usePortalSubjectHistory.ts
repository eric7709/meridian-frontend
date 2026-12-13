import {useQuery} from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import {apiPath} from '@/features/common/utils';
import type {SubjectHistoryRow} from '@/features/student/types';
import {portalKeys} from '../utils';
export const usePortalSubjectHistory=(subjectId?:number)=>useQuery({queryKey:portalKeys.subjectHistory(subjectId??0),queryFn:async()=>{const {data}=await axiosInstance.get<SubjectHistoryRow[]>(apiPath(`/students/me/results/subject/${subjectId}`));return data;},enabled:Boolean(subjectId)});
