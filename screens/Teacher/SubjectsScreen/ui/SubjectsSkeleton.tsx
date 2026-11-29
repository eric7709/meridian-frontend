export default function SubjectsSkeleton() {
  return (
    <div
      className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
      aria-busy="true"
      aria-label="Loading subjects"
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="h-[172px] animate-pulse rounded-2xl border border-[#E6E9F0] bg-white"
        />
      ))}
    </div>
  );
}
