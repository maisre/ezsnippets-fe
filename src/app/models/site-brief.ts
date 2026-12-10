/**
 * The site brief is the site name and the "what is this site about" text. AI
 * actions write from it, so they stay off until both are there. The server
 * applies the same rule (ez-api src/common/site-brief.ts): change them together.
 */
export const BRIEF_MIN_DESCRIPTION = 10;

/** What the brief still needs before AI can run, or '' when it is ready. */
export function briefGap(brief: { siteName?: string | null; description?: string | null }): string {
  const hasName = !!(brief.siteName ?? '').trim();
  const hasAbout = (brief.description ?? '').trim().length >= BRIEF_MIN_DESCRIPTION;
  if (hasName && hasAbout) return '';
  if (!hasName && !hasAbout) return 'Add a site name and a few words about the site to switch on the AI buttons.';
  return hasName
    ? 'Add a few words about the site to switch on the AI buttons.'
    : 'Add a site name to switch on the AI buttons.';
}
