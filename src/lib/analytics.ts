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

export type LpMetricEventType = "PAGE_VIEW" | "CTA_CLICK";

let initialized = false;
let lastTrackedPageViewPath: string | null = null;

function getApiBaseUrl(): string {
  const configured = import.meta.env.VITE_API_URL?.trim();
  return (configured || "https://api.fintogether.com.br").replace(/\/+$/, "");
}

function getUtmSource(): string {
  try {
    if (typeof window === "undefined" || !window.location.search) {
      return "direct";
    }
    const params = new URLSearchParams(window.location.search);
    const utm = params.get("utm_source")?.trim();
    return utm ? utm.toLowerCase().slice(0, 64) : "direct";
  } catch {
    return "direct";
  }
}

function resolveMetricPath(path?: string): string {
  const raw =
    path?.trim() ||
    (typeof window !== "undefined" ? window.location.pathname : "") ||
    "/";
  const normalized = raw.startsWith("/") ? raw : `/${raw}`;
  return normalized.slice(0, 120);
}

export function sendLpMetric(
  eventType: LpMetricEventType,
  path?: string
): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const resolvedPath = resolveMetricPath(path);
    if (eventType === "PAGE_VIEW") {
      if (lastTrackedPageViewPath === resolvedPath) {
        return;
      }
      lastTrackedPageViewPath = resolvedPath;
    }

    const endpoint = `${getApiBaseUrl()}/public/metrics/lp`;
    const payload = JSON.stringify({
      eventType,
      path: resolvedPath,
      utmSource: getUtmSource(),
    });

    if (
      typeof navigator !== "undefined" &&
      typeof navigator.sendBeacon === "function"
    ) {
      const blob = new Blob([payload], { type: "application/json" });
      if (navigator.sendBeacon(endpoint, blob)) {
        return;
      }
    }

    if (typeof fetch === "function") {
      void fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {
        // Silencia falhas de rede/API indisponível
      });
    }
  } catch {
    // Falha silenciosa intencional
  }
}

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
  window.gtag = function gtag() {
    // gtag.js requires the native Arguments object (not a rest-parameter Array)
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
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
    const clarity: ClarityFn = function () {
      clarity.q = clarity.q || [];
      // eslint-disable-next-line prefer-rest-params
      clarity.q.push(arguments as unknown as unknown[]);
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

  sendLpMetric("PAGE_VIEW");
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
    if (name === "cta_click" && cleanParams.action !== "login") {
      window.fbq("track", "Lead", {
        content_name: String(cleanParams.location ?? "cta"),
        content_category: String(cleanParams.plan ?? "STARTER"),
      });
    }
  }
  if (typeof window.clarity === "function") {
    window.clarity("event", name);
  }

  if (name === "seo_page_view") {
    const pagePath = typeof params?.page === "string" ? params.page : undefined;
    sendLpMetric("PAGE_VIEW", pagePath);
  } else if (name === "cta_click") {
    const pagePath = typeof params?.page === "string" ? params.page : undefined;
    sendLpMetric("CTA_CLICK", pagePath);
  }
}

export function setupScrollDepthTracking(
  page: string,
  thresholds: readonly number[] = [50, 75]
): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const fired = new Set<number>();

  const checkScrollDepth = () => {
    const doc = document.documentElement;
    const scrollHeight = doc.scrollHeight;
    const viewportHeight = window.innerHeight;
    const scrollable = scrollHeight - viewportHeight;
    if (scrollable <= 0) {
      return;
    }

    const scrollTop = window.scrollY || doc.scrollTop || 0;
    const percent = ((scrollTop + viewportHeight) / scrollHeight) * 100;

    for (const threshold of thresholds) {
      if (!fired.has(threshold) && percent >= threshold) {
        fired.add(threshold);
        trackEvent("scroll_depth", { percent: threshold, page });
      }
    }
  };

  window.addEventListener("scroll", checkScrollDepth, { passive: true });
  return () => {
    window.removeEventListener("scroll", checkScrollDepth);
  };
}

export function getAppDomain(): string {
  const configured = import.meta.env.VITE_APP_URL?.trim();
  return (configured || "https://app.fintogether.com.br").replace(/\/+$/, "");
}

export type UtmParamKey =
  | "utm_source"
  | "utm_medium"
  | "utm_campaign"
  | "utm_term"
  | "utm_content";

export type DefaultUtmParams = Partial<Record<UtmParamKey, string>>;

export function buildAppUrl(
  path: string,
  extraParams?: Record<string, string | undefined>,
  defaultUtms?: DefaultUtmParams
): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${getAppDomain()}${normalizedPath}`);

  let hasExternalUtmSource = false;

  if (typeof window !== "undefined" && window.location.search) {
    const allowedUtmKeys = new Set<string>([
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
    ]);
    const currentParams = new URLSearchParams(window.location.search);
    currentParams.forEach((value, key) => {
      const normalizedKey = key.toLowerCase();
      const trimmed = value.trim();
      if (allowedUtmKeys.has(normalizedKey) && trimmed) {
        url.searchParams.set(normalizedKey, trimmed.slice(0, 100));
        if (normalizedKey === "utm_source") {
          hasExternalUtmSource = true;
        }
      }
    });
  }

  if (!hasExternalUtmSource && defaultUtms) {
    for (const [key, value] of Object.entries(defaultUtms)) {
      const trimmed = value?.trim();
      if (trimmed) {
        url.searchParams.set(key, trimmed.slice(0, 100));
      }
    }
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
