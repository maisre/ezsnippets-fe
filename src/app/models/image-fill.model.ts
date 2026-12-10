/**
 * 'quick': one stock search for the user's keywords, handed out across every
 * slot by shape. No AI. 'smart': AI writes a search per slot.
 */
export type ImageFillMode = 'quick' | 'smart';

/** What the server reports after filling images. */
export interface ImageFillSummary {
  mode: ImageFillMode;
  /** Smart fill failed (e.g. AI unavailable) and quick fill ran instead. */
  fellBack: boolean;
  /** The keywords quick fill searched for. */
  keywords?: string;
  requested: number;
  filled: number;
  /**
   * Empty slots the fill left alone because they need the owner's own image
   * (logo, map, badge, QR code).
   */
  skipped?: number;
}

/** Tells the user which slots a fill deliberately left for them. */
export function ownImageNote(summary: ImageFillSummary): string {
  const n = summary.skipped ?? 0;
  if (!n) return '';
  return n === 1
    ? ' 1 slot is for your own logo, map or badge, so it was left for you to add.'
    : ` ${n} slots are for your own logos, maps or badges, so they were left for you to add.`;
}
