type EventParams = Record<string, string | number | boolean | undefined>;

type GtagFn = (...args: unknown[]) => void;

interface FbqFn {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  push?: (...args: unknown[]) => void;
  loaded?: boolean;
  version?: string;
}

interface ClarityFn {
  (...args: unknown[]): void;
  q?: unknown[][];
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFn;
    fbq?: FbqFn;
    _fbq?: FbqFn;
    clarity?: ClarityFn;
  }
}

let initialized = false;

function loadExternalScript(src: string, id: string): void {
  if (typeof document === "undefined" || document.getElementById(id)) {
    return;
  }
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function initGa4(measurementId: string): void {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId);
  loadExternalScript(
    `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`,
    "ft-ga4-script"
  );
}

function initMetaPixel(pixelId: string): void {
  if (!window.fbq) {
    const fbq: FbqFn = function (...args: unknown[]) {
      if (fbq.callMethod) {
        fbq.callMethod(...args);
      } else {
        fbq.queue?.push(args);
      }
    };
    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    window.fbq = fbq;
    window._fbq = fbq;
  }
  window.fbq("init", pixelId);
  window.fbq("track", "PageView");
  loadExternalScript(
    "https://connect.facebook.net/en_US/fbevents.js",
    "ft-meta-pixel-script"
  );
}

function initClarity(projectId: string): void {
  if (!window.clarity) {
    const clarity: ClarityFn = function (...args: unknown[]) {
      clarity.q = clarity.q || [];
      clarity.q.push(args);
    };
    clarity.q = [];
    window.clarity = clarity;
  }
  loadExternalScript(
    `https://www.clarity.ms/tag/${encodeURIComponent(projectId)}`,
    "ft-clarity-script"
  );
}

export function initAnalytics(): void {
  if (initialized || typeof window === "undefined") {
    return;
  }
  initialized = true;

  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
  const metaPixelId = import.meta.env.VITE_META_PIXEL_ID?.trim();
  const clarityId = import.meta.env.VITE_CLARITY_PROJECT_ID?.trim();

  if (gaId) {
    initGa4(gaId);
  }
  if (metaPixelId) {
    initMetaPixel(metaPixelId);
  }
  if (clarityId) {
    initClarity(clarityId);
  }
}

export function trackEvent(name: string, params?: EventParams): void {
  if (typeof window === "undefined") {
    return;
  }

  const cleanParams: Record<string, string | number | boolean> = {};
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        cleanParams[key] = value;
      }
    }
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", name, cleanParams);
  }
  if (typeof window.fbq === "function") {
    window.fbq("trackCustom", name, cleanParams);
  }
  if (typeof window.clarity === "function") {
    window.clarity("event", name);
  }
}

export function getAppDomain(): string {
  const configured = import.meta.env.VITE_APP_URL?.trim();
  return (configured || "https://app.fintogether.com.br").replace(/\/+$/, "");
}

export function buildAppUrl(
  path: string,
  extraParams?: Record<string, string | undefined>
): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${getAppDomain()}${normalizedPath}`);

  if (typeof window !== "undefined" && window.location.search) {
    const currentParams = new URLSearchParams(window.location.search);
    currentParams.forEach((value, key) => {
      if (key.toLowerCase().startsWith("utm_") && value) {
        url.searchParams.set(key, value);
      }
    });
  }

  if (extraParams) {
    for (const [key, value] of Object.entries(extraParams)) {
      if (value !== undefined && value !== "") {
        url.searchParams.set(key, value);
      }
    }
  }

  return url.toString();
}
