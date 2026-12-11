export default function SubjectsSkeleton() {
  return (
    <div
      className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
      aria-busy="true"
      aria-label="Loading subjects"
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="animate-pulse rounded-xl border border-[#E6E9F0] bg-white p-4 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-lg bg-[#E6E9F0]" />
            <div className="flex-1 space-y-2 pt-1">
              <div className="h-4 w-2/3 rounded bg-[#E6E9F0]" />
              <div className="h-3 w-1/4 rounded bg-[#F0F2F5]" />
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <div className="h-6 w-24 rounded-md bg-[#F0F2F5]" />
            <div className="h-6 w-20 rounded-md bg-[#F0F2F5]" />
          </div>
          <div className="mt-4 h-8 border-t border-[#F0F2F5]" />
        </div>
      ))}
    </div>
  );
}
