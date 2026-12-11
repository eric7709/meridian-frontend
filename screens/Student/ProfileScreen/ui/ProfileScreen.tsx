'use client';

import { usePortalMe, usePortalResults } from '@/features/portal/hooks';
import ProfileHeader from './ProfileHeader';
import ProfileHero from './ProfileHero';
import ProfileStats from './ProfileStats';
import ProfilePersonalCard from './ProfilePersonalCard';
import ProfileHealthCard from './ProfileHealthCard';
import ProfileGuardiansCard from './ProfileGuardiansCard';
import ProfileTermAverages from './ProfileTermAverages';
import ProfileSubjectsCard from './ProfileSubjectsCard';
import ProfileFeeCard from './ProfileFeeCard';
import ProfileIdCard from './ProfileIdCard';
import { getErrorMessage } from '@/shared/utils/apiError';

export default function ProfileScreen() {
  const profile = usePortalMe();
  const results = usePortalResults();
  const student = profile.data;
  const terms = results.data?.terms ?? [];
  const latest = terms.find((t) => t.term === results.data?.term) ?? terms[terms.length - 1];

  if (profile.isLoading) {
    return (
      <div className="space-y-4">
        <ProfileHeader />
        <div className="h-56 animate-pulse rounded-xl bg-white" />
        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))' }}>{[0, 1, 2, 3].map((i) => <div key={i} className="h-28 animate-pulse rounded-xl bg-white" />)}</div>
      </div>
    );
  }

  if (profile.error || !student) {
    return (
      <div className="space-y-4">
        <ProfileHeader />
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{getErrorMessage(profile.error, 'Unable to load your profile.')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 font-sans text-slate-800">
      <ProfileHeader />
      <ProfileHero student={student} />
      <ProfileStats student={student} results={results.data} loading={results.isLoading} />
      {/* main column twice as wide as the side column; wraps to one column when the screen is narrow */}
      <div className="flex flex-wrap items-start gap-4">
        <div className="min-w-0 space-y-4" style={{ flex: '2 1 480px' }}>
          <ProfilePersonalCard student={student} />
          <ProfileGuardiansCard student={student} />
          <ProfileHealthCard student={student} />
        </div>
        <div className="min-w-0 space-y-4" style={{ flex: "1 1 320px" }}>
          <ProfileIdCard student={student} sessionLabel={results.data?.sessionLabel} />
          <ProfileTermAverages terms={terms} sessionLabel={results.data?.sessionLabel} loading={results.isLoading} failed={Boolean(results.error)} />
          <ProfileSubjectsCard subjects={latest?.subjects ?? []} />
          <ProfileFeeCard />
        </div>
      </div>
    </div>
  );
}
