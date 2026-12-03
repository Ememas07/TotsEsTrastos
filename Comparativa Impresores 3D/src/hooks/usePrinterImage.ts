import { useCallback, useEffect, useState } from 'react';
import type { Printer } from '../types/printer';
import { getCadSvgDataUri } from '../utils/cadSvg';

const PHOTO_CACHE_KEY = 'fdm2026_i18n_og_cache_v1';

export type PhotoStatus = 'active' | 'reloading' | 'synced';

interface MicrolinkResponse {
  data?: {
    image?: { url?: string };
    logo?: { url?: string };
  };
}

let photoCache: Record<string, string> = {};
try {
  const raw = localStorage.getItem(PHOTO_CACHE_KEY);
  if (raw) {
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      photoCache = parsed as Record<string, string>;
    }
  }
} catch {
  photoCache = {};
}

let currentPhotoStatus: PhotoStatus = 'active';
const ogQueue: Printer[] = [];
let ogProcessing = false;
let cacheVersion = 0;

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((fn) => fn());
}

function savePhotoCache() {
  try {
    localStorage.setItem(PHOTO_CACHE_KEY, JSON.stringify(photoCache));
  } catch {
    // ignore storage errors
  }
}

async function processOgQueue() {
  if (ogProcessing || ogQueue.length === 0) return;
  ogProcessing = true;

  while (ogQueue.length > 0) {
    const p = ogQueue.shift();
    if (!p || photoCache[p.id]) continue;

    try {
      const resp = await fetch(
        `https://api.microlink.io/?url=${encodeURIComponent(p.buyUrl)}&meta=true`,
      );
      if (resp.ok) {
        const json = (await resp.json()) as MicrolinkResponse;
        const ogUrl = json.data?.image?.url ?? json.data?.logo?.url;
        if (ogUrl && ogUrl.startsWith('http')) {
          photoCache[p.id] = ogUrl;
          savePhotoCache();
          notifyListeners();
        } else {
          photoCache[p.id] = 'FAIL';
          savePhotoCache();
          notifyListeners();
        }
      }
    } catch {
      // ignore network errors
    }

    await new Promise<void>((resolve) => setTimeout(resolve, 350));
  }

  currentPhotoStatus = 'synced';
  ogProcessing = false;
  notifyListeners();
}

function enqueueOgFetch(p: Printer) {
  if (photoCache[p.id] || ogQueue.some((item) => item.id === p.id)) return;
  ogQueue.push(p);
  void processOgQueue();
}

export function clearPhotoCache() {
  photoCache = {};
  cacheVersion += 1;
  currentPhotoStatus = 'reloading';
  try {
    localStorage.removeItem(PHOTO_CACHE_KEY);
  } catch {
    // ignore storage errors
  }
  notifyListeners();
}

export function usePhotoStatus(): PhotoStatus {
  const [status, setStatus] = useState<PhotoStatus>(currentPhotoStatus);

  useEffect(() => {
    const update = () => setStatus(currentPhotoStatus);
    listeners.add(update);
    return () => {
      listeners.delete(update);
    };
  }, []);

  return status;
}

export interface PrinterImageResult {
  src: string;
  isFallback: boolean;
  onError: () => void;
}

export function usePrinterImage(printer: Printer): PrinterImageResult {
  const [, setTick] = useState(0);
  const [failedPrimary, setFailedPrimary] = useState(false);
  const [failedOg, setFailedOg] = useState(false);
  const [lastVersion, setLastVersion] = useState(cacheVersion);

  if (lastVersion !== cacheVersion) {
    setLastVersion(cacheVersion);
    setFailedPrimary(false);
    setFailedOg(false);
  }

  useEffect(() => {
    const update = () => setTick((t) => t + 1);
    listeners.add(update);
    return () => {
      listeners.delete(update);
    };
  }, []);

  const cached = photoCache[printer.id];
  const hasValidCached = Boolean(cached && cached !== 'FAIL');
  const fallbackSvg = getCadSvgDataUri(printer);

  let resolvedUrl: string | null = null;
  if (hasValidCached && !failedOg) {
    resolvedUrl = cached;
  } else if (printer.img && !failedPrimary) {
    resolvedUrl = printer.img;
  }

  useEffect(() => {
    if (!resolvedUrl && cached !== 'FAIL') {
      enqueueOgFetch(printer);
    }
  }, [resolvedUrl, cached, printer]);

  const onError = useCallback(() => {
    if (hasValidCached && !failedOg) {
      setFailedOg(true);
      return;
    }
    if (printer.img && !failedPrimary) {
      setFailedPrimary(true);
      if (photoCache[printer.id] !== 'FAIL') {
        enqueueOgFetch(printer);
      }
    }
  }, [hasValidCached, failedOg, printer, failedPrimary]);

  return {
    src: resolvedUrl ?? fallbackSvg,
    isFallback: resolvedUrl === null,
    onError,
  };
}
