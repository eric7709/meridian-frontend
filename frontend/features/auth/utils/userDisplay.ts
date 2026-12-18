// screens/AuthScreens/utils/userDisplay.ts

export function getInitials(fullName: string): string {
  return fullName
    .split(' ')
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}