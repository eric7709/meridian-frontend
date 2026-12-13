import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '@/shared/utils/axiosInstance';
import { apiPath } from '@/features/common/utils';
import type { SubjectChoiceConfig, SubjectChoiceConfigRequest, StudentSubjectChoices } from '../types';

export const subjectChoiceKeys = { all: ['subject-choice'] as const, config: (classId?: number) => [...subjectChoiceKeys.all, 'config', classId] as const, mine: () => [...subjectChoiceKeys.all, 'mine'] as const };
export const useClassSubjectConfig = (classId?: number) => useQuery({
  queryKey: subjectChoiceKeys.config(classId), enabled: !!classId,
  queryFn: async () => (await axiosInstance.get<SubjectChoiceConfig>(apiPath(`/class-subjects/${classId}`))).data,
});
export const useSaveClassSubjectConfig = () => {
  const client = useQueryClient();
  return useMutation({ mutationFn: async ({ classId, payload }: { classId: number; payload: SubjectChoiceConfigRequest }) => (await axiosInstance.put<SubjectChoiceConfig>(apiPath(`/class-subjects/${classId}`), payload)).data,
    onSuccess: (_, variables) => { void client.invalidateQueries({ queryKey: subjectChoiceKeys.config(variables.classId) }); } });
};
export const useMySubjectChoices = () => useQuery({ queryKey: subjectChoiceKeys.mine(), queryFn: async () => (await axiosInstance.get<StudentSubjectChoices>(apiPath('/class-subjects/me'))).data });
export const useSubmitMySubjectChoices = () => { const client = useQueryClient(); return useMutation({ mutationFn: async (subjectIds: number[]) => (await axiosInstance.post<StudentSubjectChoices>(apiPath('/class-subjects/me'), { subjectIds })).data, onSuccess: () => { void client.invalidateQueries({ queryKey: subjectChoiceKeys.mine() }); } }); };
