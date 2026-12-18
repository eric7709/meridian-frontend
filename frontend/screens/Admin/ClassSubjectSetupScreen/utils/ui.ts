/** Borders are set inline: Tailwind border-colour classes weren't applying reliably here and fell back to dark grey. */
export const LINE = '1px solid #EDF0F5';
export const LINE_SOFT = '1px solid #F1F3F7';
export const cardStyle = { border: LINE } as const;
export const accentCard = (color: string) => ({ border: LINE, borderTop: `4px solid ${color}` });
