import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { runtimeConfig } from './runtime-config';

/** A stock photo source the server offers (ez-api GET /images/providers). */
export interface PhotoSource {
  id: string;
  label: string;
  homepage: string;
  /** 'paid' photos go on the page as previews and are licensed before publishing. */
  license: 'free' | 'paid';
  /** Credit the source requires wherever its photos are offered, if any. */
  credit: string | null;
}

const STORAGE_KEY = 'ez.photoSource';

/**
 * Which photo sources image fill can use, and the one this user last picked.
 * The server lists them default first; the pick is a per-browser convenience,
 * and the server falls back to its default if a stored pick is switched off.
 */
@Injectable({ providedIn: 'root' })
export class PhotoSourcesService {
  private http = inject(HttpClient);
  private requested = false;
  private picked = readStored();

  sources: PhotoSource[] = [];

  /** Fetch the list once. Fills still work if this fails: the server picks. */
  load(): void {
    if (this.requested) return;
    this.requested = true;
    this.http
      .get<{ providers: PhotoSource[] }>(`${runtimeConfig.apiUrl}/images/providers`)
      .subscribe({
        next: (data) => (this.sources = data?.providers ?? []),
        error: () => (this.requested = false),
      });
  }

  /** The picked source if it is still offered, else the server's default. */
  get current(): PhotoSource | undefined {
    return this.sources.find((s) => s.id === this.picked) ?? this.sources[0];
  }

  select(id: string): void {
    this.picked = id;
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Private windows and blocked storage: the pick lasts for this visit.
    }
  }
}

function readStored(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}
