'use client';

import { useParams } from 'next/navigation';
import { useGetResultSheet, useResultSheetScores, useResultSheetExport } from '@/features/resultSheet/hooks';
import UploadDetailHeader from './UploadDetailHeader';
import UploadDetailSummary from './UploadDetailSummary';
import UploadDetailTable from './UploadDetailTable';

export default function UploadDetailScreen() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);

  const sheet = useGetResultSheet(id);
  const roster = useResultSheetScores(id);
  const exportMutation = useResultSheetExport();

  const data = sheet.data;
  const scores = roster.data;
  const loadError = (sheet.error || roster.error) as Error | null;

  const download = async () => {
    if (!id) return;
    const blob = await exportMutation.mutateAsync(id);
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${data?.code || `result-sheet-${id}`}.xlsx`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-full space-y-4 pb-10 font-sans text-slate-800">
      <UploadDetailHeader sheet={data} exporting={exportMutation.isPending} onDownload={download} />

      {loadError && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-xs text-red-700">
          {loadError.message || 'Unable to load result sheet.'}
        </p>
      )}

      {data?.status === 'REJECTED' && data.rejectionReason && (
        <div className="rounded-xl border border-[#F4C7C3] bg-[#FFEBEE] p-4">
          <p className="text-[12px] font-bold text-[#C62828]">Returned for changes</p>
          <p className="mt-1 text-[13px] text-[#B42318]">{data.rejectionReason}</p>
        </div>
      )}

      <UploadDetailSummary scores={scores} loading={roster.isLoading} />
      <UploadDetailTable rows={scores?.rows ?? []} loading={roster.isLoading} />
    </div>
  );
}
