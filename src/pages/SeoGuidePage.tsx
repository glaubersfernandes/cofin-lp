import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  buildAppUrl,
  getAppDomain,
  setupScrollDepthTracking,
  trackEvent,
} from "@/lib/analytics";
import { SEO_PAGES, type SeoPageSlug } from "@/pages/seoPagesData";
import { CALCULATOR_SLUG } from "@/pages/CoupleCalculatorPage";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  CreditCard,
  Lock,
  Play,
  ShieldCheck,
  Target,
  Users2,
  X,
} from "lucide-react";

interface SeoGuidePageProps {
  slug: SeoPageSlug;
  onNavigate: (path: string) => void;
}

export function SeoGuidePage({ slug, onNavigate }: SeoGuidePageProps) {
  const page = SEO_PAGES[slug];
  const appDomain = getAppDomain();
  const seoCampaign = page.slug.replace(/^\//, "");
  const defaultSeoUtms = {
    utm_source: "guia_seo",
    utm_medium: "conteudo",
    utm_campaign: seoCampaign,
  };
  const registerUrl = buildAppUrl(
    "/register",
    {
      plan: page.ctaPlan,
      billing: "YEARLY",
    },
    defaultSeoUtms
  );
  const starterUrl = buildAppUrl(
    "/register",
    {
      plan: "STARTER",
    },
    defaultSeoUtms
  );
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  useEffect(() => {
    return setupScrollDepthTracking(page.slug);
  }, [page.slug]);

  useEffect(() => {
    if (!isVideoModalOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsVideoModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isVideoModalOpen]);

  const handleOpenVideoModal = () => {
    setIsVideoModalOpen(true);
    trackEvent("video_open", { location: "seo_guide", page: page.slug });
  };

  useEffect(() => {
    const canonicalUrl = `https://fintogether.com.br${page.slug}`;
    document.title = page.metaTitle;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute("content", page.metaDescription);
    }
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute("href", canonicalUrl);
    }
    const ogUpdates: Array<[string, string]> = [
      ['meta[property="og:title"]', page.metaTitle],
      ['meta[property="og:description"]', page.metaDescription],
      ['meta[property="og:url"]', canonicalUrl],
    ];
    for (const [selector, content] of ogUpdates) {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute("content", content);
      }
    }

    const faqSchemaId = "ft-seo-faq-jsonld";
    document.getElementById(faqSchemaId)?.remove();
    const faqScript = document.createElement("script");
    faqScript.id = faqSchemaId;
    faqScript.type = "application/ld+json";
    faqScript.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    });
    document.head.appendChild(faqScript);

    trackEvent("seo_page_view", { page: page.slug });

    return () => {
      document.getElementById(faqSchemaId)?.remove();
    };
  }, [page]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-clip">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-lg border-b border-slate-200/80">
        <div className="container mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2 max-w-5xl">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/");
            }}
            className="flex items-center gap-2 sm:gap-2.5 font-extrabold text-lg text-slate-900 shrink-0"
          >
            <div className="bg-indigo-600 text-white h-8 w-8 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0">
              FT
            </div>
            <span>FinTogether</span>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/");
              }}
              className="text-sm font-medium text-slate-600 hover:text-indigo-600 hidden sm:inline-flex items-center gap-1"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar à página inicial
            </a>
            <Button
              asChild
              size="sm"
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold px-2.5 sm:px-3.5 whitespace-nowrap shrink-0"
            >
              <a
                href={registerUrl}
                onClick={() =>
                  trackEvent("cta_click", {
                    location: `seo_header:${page.slug}`,
                    page: page.slug,
                    plan: page.ctaPlan,
                    billing: "YEARLY",
                    action: "trial_14d",
                  })
                }
              >
                <span className="min-[380px]:hidden">Testar Grátis</span>
                <span className="hidden min-[380px]:inline">
                  Testar 14 Dias Grátis
                </span>
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-14 max-w-4xl space-y-14">
        <section className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-200 px-3.5 py-1 text-xs font-bold text-indigo-700">
            <Users2 className="h-3.5 w-3.5" />
            {page.badge}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {page.title}
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            {page.subtitle}
          </p>

          <div className="grid sm:grid-cols-2 gap-3 pt-2">
            {page.highlights.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 bg-white border border-slate-200 rounded-xl p-4 text-sm text-slate-700"
              >
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto min-h-12 h-auto py-3 px-5 sm:px-7 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold"
            >
              <a
                href={registerUrl}
                onClick={() =>
                  trackEvent("cta_click", {
                    location: `seo_hero:${page.slug}`,
                    page: page.slug,
                    plan: page.ctaPlan,
                    billing: "YEARLY",
                    action: "trial_14d",
                  })
                }
              >
                Testar Modo Casal Grátis (14 dias)
                <ArrowRight className="ml-1.5 h-4 w-4 shrink-0" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto min-h-12 h-auto py-3 px-5 sm:px-6 rounded-xl font-semibold"
            >
              <a
                href={starterUrl}
                onClick={() =>
                  trackEvent("cta_click", {
                    location: `seo_hero_free:${page.slug}`,
                    page: page.slug,
                    plan: "STARTER",
                  })
                }
              >
                Começar Grátis (Individual)
              </a>
            </Button>
          </div>
          <p className="text-xs text-slate-600">
            14 dias grátis sem cartão · Sem cobrança automática · Garantia de 7
            dias após assinar
          </p>
        </section>

        {/* Prova visual (vídeo de demonstração) */}
        <section
          aria-label="Demonstração em vídeo do FinTogether"
          className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-6 shadow-sm space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Veja o FinTogether em ação (18s)
              </h2>
              <p className="text-sm text-slate-600">
                Organização financeira compartilhada no celular e computador, sem
                planilhas.
              </p>
            </div>
            <button
              type="button"
              onClick={handleOpenVideoModal}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-sm font-semibold transition-colors cursor-pointer shrink-0"
            >
              <Play className="h-4 w-4 fill-current" />
              Assistir agora
            </button>
          </div>

          <button
            type="button"
            onClick={handleOpenVideoModal}
            aria-label="Assistir demonstração do FinTogether em vídeo (18s)"
            className="group relative block w-full aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 cursor-pointer"
          >
            <img
              src="/brag.jpg"
              alt="Prévia do vídeo de demonstração do FinTogether"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-slate-950/30 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
              <span className="h-16 w-16 rounded-full bg-indigo-600 group-hover:bg-indigo-500 text-white shadow-xl flex items-center justify-center transition-transform group-hover:scale-105">
                <Play className="h-7 w-7 fill-current ml-0.5" />
              </span>
            </div>
          </button>
        </section>

        <section className="grid gap-6">
          {page.sections.map((section) => (
            <article
              key={section.title}
              className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm space-y-3"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                {section.title}
              </h2>
              <p className="text-slate-600 leading-relaxed">{section.body}</p>
            </article>
          ))}
        </section>

        <section className="grid sm:grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
            <Lock className="h-5 w-5 text-indigo-600" />
            <h3 className="font-bold text-slate-900">Sem senha bancária</h3>
            <p className="text-xs text-slate-600">
              Privacidade total com lançamento rápido ou importação OFX oficial.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
            <CreditCard className="h-5 w-5 text-indigo-600" />
            <h3 className="font-bold text-slate-900">Cartões e parcelas</h3>
            <p className="text-xs text-slate-600">
              Acompanhe faturas, limites e compras parceladas antes do fechamento.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
            <Target className="h-5 w-5 text-indigo-600" />
            <h3 className="font-bold text-slate-900">Metas compartilhadas</h3>
            <p className="text-xs text-slate-600">
              Viagem, reserva de emergência ou imóvel com progresso em tempo real.
            </p>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold text-slate-900">
            Dúvidas frequentes
          </h2>
          <div className="space-y-3">
            {page.faqs.map((faq) => (
              <div
                key={faq.q}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2"
              >
                <h3 className="font-bold text-slate-900">{faq.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            {page.ctaTitle}
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto">{page.ctaSubtitle}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto min-h-12 h-auto py-3 px-5 sm:px-8 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold"
            >
              <a
                href={registerUrl}
                onClick={() =>
                  trackEvent("cta_click", {
                    location: `seo_bottom_cta:${page.slug}`,
                    page: page.slug,
                    plan: page.ctaPlan,
                    billing: "YEARLY",
                    action: "trial_14d",
                  })
                }
              >
                Testar 14 Dias Grátis (Sem Cartão)
                <ArrowRight className="ml-1.5 h-4 w-4 shrink-0" />
              </a>
            </Button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-300 pt-2">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-4 w-4 text-emerald-400" /> 14 dias
              grátis sem cartão
            </span>
            <span>•</span>
            <span>Garantia de 7 dias após assinar</span>
            <span>•</span>
            <span>Cancele em 1 clique</span>
          </div>
        </section>

        <section className="space-y-4">
          <div className="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                <Calculator className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Quer simular agora quanto cada um deve pagar no mês?
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Use nossa Calculadora Gratuita de Divisão de Despesas do Casal
                  (50/50 ou proporcional à renda) — sem cadastro.
                </p>
              </div>
            </div>
            <Button
              asChild
              variant="outline"
              className="border-indigo-300 bg-white hover:bg-indigo-50 text-indigo-700 font-bold rounded-xl shrink-0"
            >
              <a
                href={CALCULATOR_SLUG}
                onClick={(e) => {
                  e.preventDefault();
                  trackEvent("cta_click", {
                    location: `seo_calculator_banner:${page.slug}`,
                    page: page.slug,
                    action: "open_calculator",
                  });
                  onNavigate(CALCULATOR_SLUG);
                }}
              >
                Abrir Calculadora Grátis
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </a>
            </Button>
          </div>

          <h2 className="text-lg font-bold text-slate-900">
            Outros guias para casais
          </h2>
          <div className="grid sm:grid-cols-3 gap-3">
            {page.relatedSlugs.map((related) => {
              const target = SEO_PAGES[related];
              return (
                <a
                  key={related}
                  href={related}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(related);
                  }}
                  className="bg-white border border-slate-200 hover:border-indigo-300 rounded-2xl p-4 text-sm font-semibold text-slate-800 hover:text-indigo-700 transition-colors flex items-center justify-between gap-2"
                >
                  <span>{target.shortLabel}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>
              );
            })}
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-sm">
          <a
            href={page.relatedSlug}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(page.relatedSlug);
            }}
            className="font-semibold text-indigo-600 hover:text-indigo-700"
          >
            {page.relatedLabel} →
          </a>
          <div className="flex gap-5 text-slate-500">
            <a
              href={`${appDomain}/terms`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900"
            >
              Termos de Uso
            </a>
            <a
              href={`${appDomain}/privacy`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900"
            >
              Privacidade
            </a>
          </div>
        </div>
      </main>

      {isVideoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="seo-video-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsVideoModalOpen(false);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4"
        >
          <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3
                  id="seo-video-modal-title"
                  className="text-sm sm:text-base font-bold text-white"
                >
                  FinTogether em Ação (18s)
                </h3>
                <p className="text-xs text-slate-400">
                  Veja como é simples e sem atrito gerenciar finanças a dois
                </p>
              </div>
              <button
                type="button"
                aria-label="Fechar vídeo"
                onClick={() => setIsVideoModalOpen(false)}
                className="h-8 w-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-slate-800">
              <video
                src="/brag.mp4"
                poster="/brag.jpg"
                controls
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
