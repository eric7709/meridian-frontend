export function fieldClass(hasError: boolean): string {
  return `w-full rounded-[10px] border bg-white text-[15px] text-[#14213D] outline-none transition placeholder:text-[#8B93A5] focus-visible:ring-4 focus-visible:ring-[#2F5BEA]/20 disabled:cursor-not-allowed disabled:bg-[#F4F5F7] disabled:text-[#8B93A5] ${
    hasError
      ? 'border-[#B42318]'
      : 'border-[#CBD0DA] focus-visible:border-[#2F5BEA]'
  }`;
}

export function describedBy(
  id: string,
  error?: string,
  hint?: string,
): string | undefined {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}
