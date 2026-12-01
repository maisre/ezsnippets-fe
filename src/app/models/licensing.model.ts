/** One Shutterstock image on a page/layout that needs licensing before publish. */
export interface LicensingImage {
  shutterstockId: string;
  previewUrl: string;
  token: string;
  uses: number;
  /** Affiliate-attributed link to license this single asset on Shutterstock. */
  licenseUrl: string;
}

/** Response from the pages/layouts `/:id/licensing` endpoint. */
export interface LicensingResponse {
  images: LicensingImage[];
  /**
   * Whether the server can build a one-click "license all" Collection link on
   * demand (a collections.edit Shutterstock token is configured). The Generate
   * action is hidden when false.
   */
  collectionsEnabled: boolean;
  /**
   * Free stock photos on the page/layout, per source (e.g. Pixabay). Nothing
   * to buy for these; shown so "nothing to license" is not a surprise.
   */
  freeImages?: FreeImageCount[];
}

export interface FreeImageCount {
  provider: string;
  label: string;
  count: number;
}

/** Response from the pages/layouts `/:id/collection` (generate) endpoint. */
export interface GenerateCollectionResponse {
  /** Affiliate-wrapped Shutterstock Collection share link. */
  licenseAllUrl: string;
}
