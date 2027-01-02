import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  buildAppUrl,
  getAppDomain,
  setupScrollDepthTracking,
  trackEvent,
} from "@/lib/analytics";
import { SeoGuidePage } from "@/pages/SeoGuidePage";
import { isSeoPageSlug } from "@/pages/seoPagesData";
import {
  CALCULATOR_SLUG,
  CoupleCalculatorPage,
} from "@/pages/CoupleCalculatorPage";
import {
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Users2,
  Sparkles,
  CreditCard,
  Target,
  FileSpreadsheet,
  XCircle,
  Check,
  Crown,
  ChevronDown,
  Smartphone,
  Play,
  X,
  Menu,
  Lock,
  Scale,
  Wallet,
  Activity,
} from "lucide-react";

type BillingCycle = "MONTHLY" | "YEARLY";
type HeroView = "NOSSO" | "MEUS" | "PARCEIRA";

interface MockTransaction {
  id: string;
  initial: string;
  avatarClass: string;
  title: string;
  category: string;
  author: string;
  authorClass: string;
  amount: string;
}

interface HeroViewData {
  label: string;
  balanceLabel: string;
  balance: string;
  delta: string;
  listTitle: string;
  isSharedOverview: boolean;
  privacyNote: string;
  transactions: MockTransaction[];
}

const HERO_VIEWS: Record<HeroView, HeroViewData> = {
  NOSSO: {
    label: "Nosso",
    balanceLabel: "Total Compartilhado da Casa no Mês",
    balance: "R$ 4.000,00",
    delta: "Divisão 50/50 ativa",
    listTitle: "Despesas Compartilhadas da Casa",
    isSharedOverview: true,
    privacyNote:
      "Cada pessoa também tem seu Espaço Pessoal 100% privado.",
    transactions: [
      {
        id: "shared-1",
        initial: "L",
        avatarClass: "bg-indigo-500/20 text-indigo-300",
        title: "Supermercado São Luiz",
        category: "Alimentação",
        author: "Lucas",
        authorClass: "text-indigo-300",
        amount: "- R$ 420,00",
      },
      {
        id: "shared-2",
        initial: "M",
        avatarClass: "bg-pink-500/20 text-pink-300",
        title: "Jantar a Dois",
        category: "Lazer",
        author: "Marina",
        authorClass: "text-pink-300",
        amount: "- R$ 180,00",
      },
    ],
  },
  MEUS: {
    label: "Lucas",
    balanceLabel: "Pagos por Lucas na Casa",
    balance: "R$ 2.400,00",
    delta: "60% do mês da casa",
    listTitle: "Despesas da Casa Pagas por Lucas",
    isSharedOverview: false,
    privacyNote:
      "Gastos pessoais de Lucas ficam em seu Workspace individual — ninguém mais vê.",
    transactions: [
      {
        id: "meus-1",
        initial: "L",
        avatarClass: "bg-indigo-500/20 text-indigo-300",
        title: "Supermercado São Luiz",
        category: "Alimentação",
        author: "Lucas",
        authorClass: "text-indigo-300",
        amount: "- R$ 420,00",
      },
      {
        id: "meus-2",
        initial: "L",
        avatarClass: "bg-indigo-500/20 text-indigo-300",
        title: "Energia & Condomínio",
        category: "Moradia",
        author: "Lucas",
        authorClass: "text-indigo-300",
        amount: "- R$ 890,00",
      },
    ],
  },
  PARCEIRA: {
    label: "Marina",
    balanceLabel: "Pagos por Marina na Casa",
    balance: "R$ 1.600,00",
    delta: "40% do mês da casa",
    listTitle: "Despesas da Casa Pagas por Marina",
    isSharedOverview: false,
    privacyNote:
      "Gastos pessoais de Marina ficam em seu Workspace individual — ninguém mais vê.",
    transactions: [
      {
        id: "parceira-1",
        initial: "M",
        avatarClass: "bg-pink-500/20 text-pink-300",
        title: "Aluguel do Apartamento",
        category: "Moradia",
        author: "Marina",
        authorClass: "text-pink-300",
        amount: "- R$ 1.250,00",
      },
      {
        id: "parceira-2",
        initial: "M",
        avatarClass: "bg-pink-500/20 text-pink-300",
        title: "Internet Fibra + Streaming",
        category: "Casa",
        author: "Marina",
        authorClass: "text-pink-300",
        amount: "- R$ 170,00",
      },
    ],
  },
};

const HERO_VIEW_ORDER: HeroView[] = ["NOSSO", "MEUS", "PARCEIRA"];

const NAV_LINKS = [
  { href: "#comparativo", label: "Por que FinTogether" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#features", label: "Recursos" },
  { href: "#pricing", label: "Planos & Preços" },
  { href: "#faq", label: "Dúvidas" },
];

const FAQS = [
  {
    q: "Posso testar o Modo Casal grátis antes de pagar? Precisa de cartão?",
    a: "Sim! Ao criar sua conta pelo botão do Modo Casal, os 14 dias grátis completos do plano Casal & Família são ativados automaticamente — sem cadastrar cartão de crédito e sem cobrança automática. Você já entra com conta e categorias padrão prontas para lançar e, se decidir não assinar ao fim dos 14 dias, sua conta volta automaticamente para o plano Starter gratuito sem apagar nenhum dado.",
  },
  {
    q: "Precisamos pagar duas assinaturas para usar em casal?",
    a: "Não! Uma única assinatura do plano Casal & Família (R$ 29,90/mês ou R$ 24,16/mês no anual) libera o Workspace compartilhado para até 5 membros. Você convida seu parceiro(a) por e-mail, link direto ou WhatsApp — mesmo que ele(a) ainda não tenha conta, o convite fica salvo durante o cadastro e abre direto no espaço do casal com logins individuais.",
  },
  {
    q: "Meus gastos pessoais ficam realmente privados? Como funciona o 'Meu, Seu e Nosso'?",
    a: "Sim. Cada pessoa tem seu próprio Workspace Pessoal (100% privado, onde o parceiro não tem acesso) e um Workspace Compartilhado apenas para as contas da casa. Dentro do espaço do casal, cada lançamento registra quem pagou, permitindo filtrar por autor e calcular automaticamente o Acerto de Contas (50/50 ou proporcional à renda).",
  },
  {
    q: "Vou ter que lançar tudo na mão? Tem Open Finance ou importação de banco?",
    a: "Você não precisa perder tempo com planilhas nem informar senha bancária. No dia a dia, um lançamento leva cerca de 5 segundos pelo celular (PWA). Contas fixas e compras parceladas são lançadas automaticamente todos os meses, e você pode importar extratos OFX (Itaú, Bradesco, BB, Santander, Inter, BTG, Caixa, Nubank e outros) em 1 clique com deduplicação automática — disponível nos 14 dias grátis e nos planos pagos. Open Finance opcional está no nosso roadmap futuro.",
  },
  {
    q: "É seguro? Como meus dados são protegidos?",
    a: "Nunca pedimos senha bancária nem dados de acesso ao seu banco. Toda comunicação usa HTTPS/TLS, senhas são armazenadas com hash criptográfico BCrypt, os dados são isolados por Workspace e os pagamentos são processados pelo Stripe (certificado PCI-DSS Nível 1). Em conformidade com a LGPD, você pode exportar tudo em PDF/Excel ou excluir sua conta em 1 clique.",
  },
  {
    q: "Quais formas de pagamento são aceitas e como funciona a garantia?",
    a: "As assinaturas são pagas com cartão de crédito via Stripe, no ciclo mensal ou anual (com 2 meses grátis). Já no acerto das despesas da casa entre o casal, o app oferece a opção de copiar a chave Pix do parceiro em 1 clique (chave opcional e privada ao espaço) e marcar o mês como acertado. Além dos 14 dias grátis sem cartão, toda assinatura conta com garantia incondicional de reembolso de 7 dias após a contratação (Art. 49 do CDC) e cancelamento online em 1 clique, sem multa ou fidelidade.",
  },
  {
    q: "O que acontece com meus dados se eu cancelar ou terminar o teste de 14 dias?",
    a: "Nenhum dado é apagado. Ao final do teste de 14 dias (ou após um cancelamento), o espaço volta ao plano Starter gratuito: o proprietário continua usando normalmente dentro dos limites gratuitos, o parceiro convidado mantém acesso de leitura aos lançamentos compartilhados e vocês podem exportar os relatórios em PDF ou Excel quando quiserem.",
  },
  {
    q: "Posso usar no celular como aplicativo?",
    a: "Sim! O FinTogether é um Web App (PWA) com barra inferior mobile e botão '+' para lançar despesas em segundos ou abrir o Acerto do Casal direto do celular: basta abrir no Safari (iPhone) ou Chrome (Android) e tocar em 'Adicionar à Tela de Início' para ter o app completo sem ocupar espaço na loja.",
  },
  {
    q: "Quem é a empresa por trás do FinTogether e qual o prazo de suporte?",
    a: "O FinTogether é desenvolvido e operado pela G3S Tecnologia (Fortaleza/CE, Brasil). Nosso suporte oficial atende por e-mail em contato@fintogether.com.br com prazo médio de resposta de até 1 dia útil, e questões de privacidade/LGPD podem ser enviadas diretamente ao nosso DPO em privacidade@fintogether.com.br.",
  },
];

export default function LandingPage() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== "undefined"
      ? window.location.pathname.replace(/\/+$/, "") || "/"
      : "/"
  );
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("YEARLY");
  const [heroView, setHeroView] = useState<HeroView>("NOSSO");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname.replace(/\/+$/, "") || "/");
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (pathname === "/") {
      document.title =
        "FinTogether | Gestão Financeira Pessoal e para Casais";
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) {
        descMeta.setAttribute(
          "content",
          "Organize a vida financeira a dois ou individualmente em um só lugar. Visão Meu, Seu e Nosso, faturas de cartão, metas do casal, OFX e investimentos B3/Cripto em tempo real."
        );
      }
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) {
        canonical.setAttribute("href", "https://fintogether.com.br/");
      }
    }
  }, [pathname]);

  const navigateTo = (path: string) => {
    const normalized = path.replace(/\/+$/, "") || "/";
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, "", normalized);
    }
    setPathname(normalized);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const appDomain = getAppDomain();
  const defaultHomeUtms = {
    utm_source: "lp_home",
    utm_medium: "website",
    utm_campaign: "fintogether_lp",
  };
  const loginUrl = buildAppUrl("/login");
  const starterUrl = buildAppUrl(
    "/register",
    {
      plan: "STARTER",
      billing: billingCycle,
    },
    defaultHomeUtms
  );
  const proUrl = buildAppUrl(
    "/register",
    {
      plan: "PRO",
      billing: billingCycle,
    },
    defaultHomeUtms
  );
  const familyUrl = buildAppUrl(
    "/register",
    {
      plan: "FAMILY",
      billing: billingCycle,
    },
    defaultHomeUtms
  );

  const activeHeroView = HERO_VIEWS[heroView];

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

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }
    return setupScrollDepthTracking("/");
  }, [pathname]);

  const handleBillingChange = (cycle: BillingCycle) => {
    setBillingCycle(cycle);
    trackEvent("billing_cycle_toggle", { billing: cycle });
  };

  const handleOpenVideoModal = (location: string) => {
    setIsVideoModalOpen(true);
    trackEvent("video_modal_open", { location });
    trackEvent("video_open", { location, page: "/" });
  };

  const handleHeroViewChange = (view: HeroView) => {
    setHeroView(view);
    trackEvent("hero_mockup_view_change", { view });
  };

  if (pathname === CALCULATOR_SLUG) {
    return <CoupleCalculatorPage onNavigate={navigateTo} />;
  }

  if (isSeoPageSlug(pathname)) {
    return <SeoGuidePage slug={pathname} onNavigate={navigateTo} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-clip">
      {/* --- HEADER --- */}
      <header className="fixed top-0 inset-x-0 bg-white/80 backdrop-blur-lg border-b border-slate-200/70 z-50">
        <div className="container mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2">
          <a
            href="#"
            className="flex items-center gap-2 sm:gap-2.5 font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 shrink-0"
          >
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 h-8 w-8 sm:h-9 sm:w-9 rounded-xl text-white flex items-center justify-center text-xs sm:text-sm font-extrabold shadow-sm shrink-0">
              FT
            </div>
            <span>FinTogether</span>
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-indigo-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex font-semibold text-slate-700"
            >
              <a
                href={loginUrl}
                onClick={() =>
                  trackEvent("cta_click", {
                    location: "header",
                    action: "login",
                  })
                }
              >
                Entrar
              </a>
            </Button>
            <Button
              asChild
              size="sm"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm px-2.5 sm:px-3.5 whitespace-nowrap shrink-0"
            >
              <a
                href={familyUrl}
                onClick={() =>
                  trackEvent("cta_click", {
                    location: "header",
                    plan: "FAMILY",
                    billing: billingCycle,
                    action: "trial_14d",
                  })
                }
              >
                <span className="min-[400px]:hidden">Testar Grátis</span>
                <span className="hidden min-[400px]:inline">
                  Testar 14 Dias Grátis
                </span>
              </a>
            </Button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              className="md:hidden inline-flex items-center justify-center h-9 w-9 shrink-0 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {isMobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Navegação móvel"
            className="md:hidden border-t border-slate-200 bg-white/95 backdrop-blur-lg px-4 py-4 space-y-3 shadow-lg"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-indigo-600 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="pt-2 border-t border-slate-200 flex flex-col gap-2">
              <Button
                asChild
                variant="outline"
                className="w-full justify-center font-semibold"
              >
                <a
                  href={loginUrl}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    trackEvent("cta_click", {
                      location: "mobile_menu",
                      action: "login",
                    });
                  }}
                >
                  Entrar
                </a>
              </Button>
              <Button
                asChild
                className="w-full justify-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
              >
                <a
                  href={familyUrl}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    trackEvent("cta_click", {
                      location: "mobile_menu",
                      plan: "FAMILY",
                      billing: billingCycle,
                      action: "trial_14d",
                    });
                  }}
                >
                  Testar Modo Casal (14 dias grátis)
                </a>
              </Button>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* --- HERO SECTION --- */}
        <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 px-4">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 blur-3xl opacity-25 w-[850px] h-[520px] bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 rounded-full" />
          </div>

          <div className="container mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Coluna Esquerda: Copywriting & CTAs */}
            <div className="lg:col-span-7 min-w-0 space-y-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs sm:text-sm font-semibold shadow-sm max-w-full">
                <Sparkles className="h-4 w-4 text-indigo-600 shrink-0" />
                <span>Gestão financeira inteligente para casais</span>
              </div>

              <h1 className="text-3xl min-[380px]:text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-slate-900 break-words">
                Finanças a dois,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  sem brigas por planilhas.
                </span>
              </h1>

              <p className="text-base sm:text-xl text-slate-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Divisão justa para as despesas da casa e privacidade para o dinheiro de cada um. Tudo sincronizado no celular em tempo real.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1">
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto min-h-14 h-auto py-3 px-5 sm:px-8 bg-indigo-600 hover:bg-indigo-700 text-white text-sm sm:text-base font-bold rounded-xl shadow-lg shadow-indigo-600/25 transition-all"
                >
                  <a
                    href={familyUrl}
                    onClick={() =>
                      trackEvent("cta_click", {
                        location: "hero",
                        plan: "FAMILY",
                        billing: billingCycle,
                        action: "trial_14d",
                      })
                    }
                  >
                    Testar Modo Casal Grátis (14 dias)
                    <ArrowRight className="ml-1.5 h-5 w-5 shrink-0" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto min-h-14 h-auto py-3 px-5 sm:px-7 text-sm sm:text-base font-semibold rounded-xl border-slate-300 bg-white hover:bg-slate-100 text-slate-700 shadow-sm flex items-center justify-center gap-2"
                  onClick={() => handleOpenVideoModal("hero")}
                >
                  <Play className="h-4 w-4 fill-indigo-600 text-indigo-600 shrink-0" />
                  Assistir Vídeo (18s)
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600 pt-1">
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  14 dias grátis · Sem cartão agora
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Não pede senha bancária
                </span>
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Sem cobrança automática
                </span>
              </div>
            </div>

            {/* Coluna Direita: Mockup Realista e Focado do Produto */}
            <div className="lg:col-span-5 min-w-0 relative">
              <div className="absolute inset-0 sm:-inset-4 bg-gradient-to-tr from-blue-500/20 to-indigo-500/20 blur-2xl rounded-3xl pointer-events-none" />

              <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl text-white space-y-4">
                {/* Barra de Topo do Workspace */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-xs shadow-inner shrink-0">
                      FT
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold flex flex-wrap items-center gap-1.5">
                        Espaço do Casal
                        <span className="bg-indigo-500/20 text-indigo-200 text-[11px] px-2 py-0.5 rounded font-semibold border border-indigo-500/30">
                          CASAL
                        </span>
                      </div>
                      <div className="text-xs text-slate-300">
                        2 membros • Contas da casa em tempo real
                      </div>
                    </div>
                  </div>

                  {/* Seletor Interativo de quem pagou na casa */}
                  <div
                    role="group"
                    aria-label="Filtrar quem pagou no espaço do casal"
                    className="bg-slate-800/90 rounded-lg p-1 flex flex-wrap gap-1 text-xs font-semibold border border-slate-700/60"
                  >
                    {HERO_VIEW_ORDER.map((viewKey) => {
                      const isActive = heroView === viewKey;
                      return (
                        <button
                          key={viewKey}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => handleHeroViewChange(viewKey)}
                          className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                            isActive
                              ? "bg-indigo-600 text-white shadow-sm"
                              : "text-slate-300 hover:text-white"
                          }`}
                        >
                          {HERO_VIEWS[viewKey].label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Resumo da Visão Selecionada */}
                <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs text-slate-300">
                      {activeHeroView.balanceLabel}
                    </div>
                    <div className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                      {activeHeroView.balance}
                    </div>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shrink-0">
                    {activeHeroView.delta}
                  </span>
                </div>

                {/* Meta Compartilhada (em Nosso) ou Destaque de Privacidade (ao filtrar por membro) */}
                {activeHeroView.isSharedOverview ? (
                  <div className="bg-gradient-to-r from-indigo-900/50 to-blue-900/30 border border-indigo-500/30 rounded-xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-bold flex items-center gap-2">
                        <Target className="h-4 w-4 text-indigo-300" />
                        Meta do Casal: Viagem Europa 2027 ✈️
                      </span>
                      <span className="font-bold text-indigo-200 text-xs">
                        76%
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-800/80 rounded-full overflow-hidden">
                      <div className="h-full w-[76%] bg-gradient-to-r from-blue-500 to-indigo-400 rounded-full" />
                    </div>
                    <div className="flex justify-between text-xs text-slate-300">
                      <span>
                        Acumulado: <strong>R$ 22.800,00</strong>
                      </span>
                      <span>
                        Alvo: <strong>R$ 30.000,00</strong>
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-xl p-3.5 flex items-start gap-2.5">
                    <Lock className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-200 leading-relaxed">
                      <strong className="text-emerald-300">
                        Privacidade garantida:
                      </strong>{" "}
                      {activeHeroView.privacyNote}
                    </div>
                  </div>
                )}

                {/* Divisão com Autoria: Quem pagou o quê na casa */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center justify-between">
                    <span>{activeHeroView.listTitle}</span>
                    <span className="text-[11px] text-indigo-300 font-normal">
                      Tempo Real
                    </span>
                  </div>

                  {activeHeroView.transactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="bg-slate-800/70 border border-slate-700/50 rounded-xl p-3 flex items-center justify-between gap-2 text-xs sm:text-sm"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`h-7 w-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${tx.avatarClass}`}
                        >
                          {tx.initial}
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-white truncate">
                            {tx.title}
                          </div>
                          <div className="text-xs text-slate-300">
                            {tx.category} • Pago por{" "}
                            <span className={`font-medium ${tx.authorClass}`}>
                              {tx.author}
                            </span>
                          </div>
                        </div>
                      </div>
                      <span className="font-bold text-rose-300 text-xs sm:text-sm shrink-0">
                        {tx.amount}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer do Card sem botão duplicado de vídeo */}
                <div className="pt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 border-t border-slate-800/80">
                  <span className="flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-indigo-400" />
                    Espaços pessoais privados
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Acerto 50/50 + Copiar Pix
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- COMPARATIVO: O JEITO ANTIGO VS FINTOGETHER --- */}
        <section
          id="comparativo"
          className="scroll-mt-20 py-20 bg-white border-y border-slate-200"
        >
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                Por que planilhas falham na vida a dois?
              </h2>
              <p className="text-slate-600">
                Veja a diferença entre tentar anotar gastos no WhatsApp/Excel e
                ter um sistema pensado para a rotina real do casal.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Jeito Antigo */}
              <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-rose-700 font-bold text-sm bg-rose-100 px-3 py-1 rounded-full">
                  <XCircle className="h-4 w-4" /> O Jeito Antigo (Planilhas &
                  Notas)
                </div>
                <ul className="space-y-3 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <XCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                    <span>
                      Planilhas impossíveis de preencher pelo celular na fila do
                      mercado.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <XCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                    <span>
                      Apenas uma pessoa alimenta os dados e acaba ficando
                      sobrecarregada.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <XCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                    <span>
                      Susto todo mês quando a fatura do cartão de crédito fecha
                      acima do esperado.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <XCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                    <span>
                      Mistura confusa entre gastos individuais e despesas da
                      casa.
                    </span>
                  </li>
                </ul>
              </div>

              {/* Com FinTogether */}
              <div className="rounded-2xl border-2 border-indigo-600 bg-indigo-50/30 p-7 space-y-4 shadow-md">
                <div className="inline-flex items-center gap-2 text-indigo-700 font-bold text-sm bg-indigo-100 px-3 py-1 rounded-full">
                  <CheckCircle2 className="h-4 w-4" /> Com o FinTogether
                </div>
                <ul className="space-y-3 text-sm text-slate-800">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Logins independentes:</strong> cada um lança pelo
                      próprio celular em 5 segundos.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Visão &ldquo;Meu, Seu e Nosso&rdquo;:</strong>{" "}
                      saiba exatamente o que é de cada um e o que é do casal.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Acerto de contas automático:</strong> saiba quem
                      pagou mais no mês, quanto transferir (50/50 ou
                      proporcional), copie a chave Pix em 1 clique e marque o
                      mês como acertado.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Quanto posso gastar hoje + Score 0–100:</strong>{" "}
                      limite diário seguro e dicas inteligentes antes de passar
                      o cartão.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            {/* CTA contextual pós-comparativo */}
            <div className="mt-10 text-center space-y-2.5">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto min-h-12 h-auto py-3 px-5 sm:px-7 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md shadow-indigo-600/20"
              >
                <a
                  href={familyUrl}
                  onClick={() =>
                    trackEvent("cta_click", {
                      location: "comparativo",
                      plan: "FAMILY",
                      billing: billingCycle,
                      action: "trial_14d",
                    })
                  }
                >
                  Testar o Acerto do Casal Grátis (14 dias)
                  <ArrowRight className="ml-1.5 h-4 w-4 shrink-0" />
                </a>
              </Button>
              <p className="text-xs text-slate-600">
                Sem cartão de crédito · Sem cobrança automática · Seus dados
                pessoais continuam privados
              </p>
            </div>
          </div>
        </section>

        {/* --- COMO FUNCIONA EM 3 PASSOS --- */}
        <section
          id="como-funciona"
          className="scroll-mt-20 py-20 bg-slate-50 border-b border-slate-200"
        >
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold">
                <Users2 className="h-3.5 w-3.5" /> Comece em menos de 2 minutos
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                Como funciona a vida financeira a dois no FinTogether
              </h2>
              <p className="text-slate-600 text-base sm:text-lg">
                Veja o passo a passo real do cadastro até o primeiro acerto do
                casal — sem cartão de crédito e sem misturar gastos pessoais.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Passo 1 */}
              <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center h-9 w-9 rounded-xl bg-indigo-600 text-white font-extrabold text-sm shadow-sm">
                      1
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full">
                      30 segundos
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Crie sua conta com 14 dias grátis automáticos
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Ao entrar pelo Modo Casal, seu teste gratuito de 14 dias{" "}
                    <strong className="text-slate-800">
                      ativa automaticamente sem cartão
                    </strong>{" "}
                    — já com conta Carteira e categorias prontas para começar na
                    hora.
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-700">
                      Espaço Pessoal (Você)
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                      <Lock className="h-3 w-3" /> Privado
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-1.5 border-t border-slate-200/70">
                    <span className="font-semibold text-slate-700">
                      Espaço do Casal
                    </span>
                    <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
                      14 dias grátis ativo
                    </span>
                  </div>
                </div>
              </div>

              {/* Passo 2 */}
              <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center h-9 w-9 rounded-xl bg-indigo-600 text-white font-extrabold text-sm shadow-sm">
                      2
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                      E-mail ou WhatsApp
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Convide seu parceiro(a) com privacidade
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Envie o convite por e-mail ou link direto no WhatsApp —{" "}
                    <strong className="text-slate-800">
                      mesmo se ainda não tiver conta
                    </strong>
                    , o convite fica salvo no cadastro e abre direto no espaço
                    do casal com logins independentes.
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-800">
                      marina@email.com
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-indigo-100 text-indigo-700">
                      Editor(a)
                    </span>
                  </div>
                  <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-600">
                    <span className="inline-flex items-center gap-1 rounded-md bg-white border border-slate-200 px-2 py-1 font-medium text-slate-700">
                      Copiar link
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-600 text-white px-2 py-1 font-semibold">
                      Enviar no WhatsApp
                    </span>
                  </div>
                </div>
              </div>

              {/* Passo 3 */}
              <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center justify-center h-9 w-9 rounded-xl bg-indigo-600 text-white font-extrabold text-sm shadow-sm">
                      3
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                      Acerto automático
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Lancem os gastos e vejam o acerto do mês
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Cada um lança no celular em 5s pelo botão{" "}
                    <strong className="text-slate-800">+</strong> (ou importa
                    OFX / usa fixas e parcelas). A tela de Acerto do Casal
                    calcula quanto transferir, libera{" "}
                    <strong className="text-slate-800">
                      Copiar Pix em 1 clique
                    </strong>{" "}
                    e marca o mês como acertado.
                  </p>
                </div>

                <div className="rounded-xl bg-indigo-50/70 border border-indigo-200/80 p-3.5 space-y-2 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-1 text-slate-700">
                    <span>Contas da casa no mês</span>
                    <strong className="text-slate-900">R$ 4.000,00</strong>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-1 font-bold text-indigo-800 pt-1 border-t border-indigo-200/70">
                    <span>Acerto 50/50 pronto:</span>
                    <span>Marina → Lucas: R$ 400</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
                    <span className="inline-flex items-center gap-1 rounded-md bg-white border border-indigo-200 px-2 py-0.5 font-semibold text-indigo-700">
                      Copiar Pix
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-600 text-white px-2 py-0.5 font-semibold">
                      Marcar acertado
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 text-center space-y-2">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto min-h-12 h-auto py-3 px-5 sm:px-7 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md shadow-indigo-600/20"
              >
                <a
                  href={familyUrl}
                  onClick={() =>
                    trackEvent("cta_click", {
                      location: "como_funciona",
                      plan: "FAMILY",
                      billing: billingCycle,
                      action: "trial_14d",
                    })
                  }
                >
                  Começar Agora — 14 Dias Grátis no Modo Casal
                  <ArrowRight className="ml-1.5 h-4 w-4 shrink-0" />
                </a>
              </Button>
              <p className="text-xs text-slate-600">
                Sem cartão de crédito · Convide seu parceiro(a) assim que entrar
              </p>
            </div>
          </div>
        </section>

        {/* --- FEATURES BENTO GRID --- */}
        <section id="features" className="scroll-mt-20 py-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold">
                <Sparkles className="h-3.5 w-3.5" /> Inteligência Financeira no
                Dashboard
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                Tudo o que vocês precisam para crescer juntos
              </h2>
              <p className="text-lg text-slate-600">
                Decisões claras antes de gastar, acerto justo no fim do mês e
                controle completo das contas até a carteira de investimentos.
              </p>
            </div>

            {/* Destaque Onda 1: 3 Diferenciais de Inteligência Financeira */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-8">
              {/* 1. Acerto de Contas do Casal */}
              <div className="bg-white rounded-2xl p-7 border-2 border-indigo-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="h-11 w-11 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
                      <Scale className="h-6 w-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                      50/50 ou Proporcional
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Acerto de Contas do Casal
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Tela dedicada que lista cada gasto da casa, calcula quanto
                    transferir (50/50 ou proporcional à renda), oferece{" "}
                    <strong className="text-slate-800">
                      Copiar Pix em 1 clique
                    </strong>{" "}
                    (chave opcional e privada) e permite marcar o mês como
                    acertado.
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-slate-600 pb-1 border-b border-slate-200/80">
                    <span>Despesas da casa no mês</span>
                    <strong className="text-slate-900">R$ 4.000,00</strong>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700">
                        Lucas pagou (60%)
                      </span>
                      <span className="font-bold text-slate-900">
                        R$ 2.400,00
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full w-[60%] bg-indigo-600 rounded-full" />
                    </div>
                    <div className="flex items-center justify-between text-xs pt-0.5">
                      <span className="font-semibold text-slate-700">
                        Marina pagou (40%)
                      </span>
                      <span className="font-bold text-slate-900">
                        R$ 1.600,00
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full w-[40%] bg-pink-500 rounded-full" />
                    </div>
                  </div>
                  <div className="rounded-lg bg-indigo-50 border border-indigo-200/70 px-3 py-2 text-xs text-indigo-900 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-1 font-semibold">
                      <span>Combinado 50/50 (R$ 2.000 cada)</span>
                      <span className="text-indigo-700">Marina → Lucas: R$ 400</span>
                    </div>
                    <p className="text-[11px] text-indigo-700/90">
                      Copiar Pix em 1 clique · Marcar como acertado · Proporcional em 1 toque.
                    </p>
                  </div>
                  <div className="pt-1 text-right">
                    <a
                      href={CALCULATOR_SLUG}
                      onClick={(e) => {
                        e.preventDefault();
                        trackEvent("cta_click", {
                          location: "features_settlement_card",
                          action: "open_calculator",
                        });
                        navigateTo(CALCULATOR_SLUG);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
                    >
                      Simular na Calculadora Gratuita
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* 2. Quanto Posso Gastar Hoje (Safe-to-Spend) */}
              <div className="bg-white rounded-2xl p-7 border-2 border-emerald-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="h-11 w-11 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                      <Wallet className="h-6 w-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                      Safe-to-Spend
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Quanto Posso Gastar Hoje
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Antes de sair ou passar o cartão, veja o saldo livre do mês
                    já descontando contas comprometidas e descubra seu limite
                    diário seguro até o fechamento do mês.
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Limite diário seguro
                    </span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                      Saudável
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-extrabold text-slate-900">
                      R$ 145,00
                      <span className="text-xs font-semibold text-slate-500">
                        /dia
                      </span>
                    </span>
                    <span className="text-xs text-slate-500">
                      12 dias restantes
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full w-[68%] bg-emerald-500 rounded-full" />
                  </div>
                  <div className="text-[11px] text-slate-500 flex items-center justify-between">
                    <span>Saldo livre no mês</span>
                    <strong className="text-slate-800">R$ 1.740,00</strong>
                  </div>
                </div>
              </div>

              {/* 3. Score de Saúde Financeira + Dicas Inteligentes */}
              <div className="bg-white rounded-2xl p-7 border-2 border-blue-200/80 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="h-11 w-11 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                      <Activity className="h-6 w-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                      Score 0–100 + Dicas
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Score de Saúde Financeira
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Avalia automaticamente taxa de poupança, peso das faturas de
                    cartão e aderência aos orçamentos, exibindo alertas e dicas
                    inteligentes personalizadas no Dashboard.
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-extrabold text-blue-600">
                        84
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        / 100
                      </span>
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700">
                      Excelente
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 text-[11px] text-center">
                    <div className="rounded-lg bg-white border border-slate-200 py-1 px-1.5">
                      <div className="text-slate-500">Poupança</div>
                      <div className="font-bold text-emerald-600">24%</div>
                    </div>
                    <div className="rounded-lg bg-white border border-slate-200 py-1 px-1.5">
                      <div className="text-slate-500">Cartão</div>
                      <div className="font-bold text-slate-800">22%</div>
                    </div>
                    <div className="rounded-lg bg-white border border-slate-200 py-1 px-1.5">
                      <div className="text-slate-500">Metas</div>
                      <div className="font-bold text-indigo-600">95%</div>
                    </div>
                  </div>
                  <div className="rounded-lg bg-blue-50/80 border border-blue-200/70 px-2.5 py-2 text-[11px] text-blue-900 leading-snug">
                    <strong>Dica:</strong> Poupança acima de 20% no mês. Bom
                    momento para reforçar a meta da viagem.
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm space-y-3">
                <div className="h-11 w-11 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
                  <Users2 className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">
                  Workspaces Compartilhados
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Tenha um espaço pessoal só seu e outro compartilhado com seu
                  parceiro(a) ou família, com controle de permissões (Admin,
                  Editor ou Visualizador).
                </p>
              </div>

              <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm space-y-3">
                <div className="h-11 w-11 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
                  <CreditCard className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">
                  Gestão Real de Cartões e Parcelas
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Fechamento automático por dia de corte, controle de limite
                  comprometido, acompanhamento de parcelas (3/10 pagas) e
                  pagamento de fatura em 1 clique.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm space-y-3">
                <div className="h-11 w-11 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">
                  Investimentos B3, FIIs & Cripto
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Cálculo automático de preço médio e atualização de cotações da
                  B3, Criptomoedas e Câmbio integradas ao seu patrimônio.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm space-y-3">
                <div className="h-11 w-11 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                  <FileSpreadsheet className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">
                  Conciliação OFX + Exportação PDF/Excel
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Importe o arquivo OFX do seu banco sem lançamentos duplicados
                  e exporte relatórios completos em PDF ou Excel quando quiser.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm space-y-3">
                <div className="h-11 w-11 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">
                  Orçamentos Mensais & Metas
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Defina tetos de gastos por categoria (ex: iFood, Lazer) e
                  acompanhe reservas para viagem, casamento ou imóvel próprio.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm space-y-3">
                <div className="h-11 w-11 bg-cyan-100 text-cyan-600 rounded-xl flex items-center justify-center">
                  <Smartphone className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">
                  App PWA + Alertas por E-mail
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Instale na tela inicial do celular com barra inferior mobile,
                  botão <strong>+</strong> de lançamento rápido, atalho para o
                  Acerto do Casal e lembretes automáticos por e-mail.
                </p>
              </div>
            </div>

            {/* Resposta direta à objeção: Vou ter que lançar tudo na mão? */}
            <div className="max-w-6xl mx-auto mt-10 rounded-2xl border border-indigo-200/80 bg-white p-6 sm:p-8 shadow-sm">
              <div className="grid lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5 space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-100">
                    Sem trabalho repetitivo · Sem senha bancária
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    &ldquo;Vou ter que lançar tudo na mão?&rdquo;
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Não. Hoje o FinTogether combina{" "}
                    <strong className="text-slate-800">
                      lançamento rápido, automação de contas fixas/parcelas e
                      importação OFX
                    </strong>{" "}
                    — sem exigir login ou senha do seu banco.
                  </p>
                </div>

                <div className="lg:col-span-7 grid sm:grid-cols-3 gap-4 text-xs">
                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-1.5">
                    <p className="font-bold text-slate-900 text-sm">
                      1. Lançamento em 5s
                    </p>
                    <p className="text-slate-600 leading-relaxed">
                      Cada um registra no próprio celular (PWA) na hora da
                      compra, já com autor identificado.
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-1.5">
                    <p className="font-bold text-slate-900 text-sm">
                      2. Fixas e parcelas automáticas
                    </p>
                    <p className="text-slate-600 leading-relaxed">
                      Cadastre aluguel, internet ou uma compra em 12x uma única
                      vez — os meses seguintes entram sozinhos.
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-1.5">
                    <p className="font-bold text-slate-900 text-sm">
                      3. Extrato OFX em 1 clique
                    </p>
                    <p className="text-slate-600 leading-relaxed">
                      Importe `.ofx` (Itaú, Bradesco, BB, Santander, Inter, BTG,
                      Caixa e outros) sem duplicar — incluso no teste de 14 dias
                      e planos pagos.
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-4 pt-3 border-t border-slate-100">
                <strong>Transparência sobre Open Finance:</strong> hoje não
                conectamos direto à sua conta bancária; o Open Finance opcional
                está no nosso roadmap futuro, mantendo sempre a opção de uso sem
                vínculo bancário.
              </p>
            </div>
          </div>
        </section>

        {/* --- TRUST & REAL-WORLD SCENARIOS SECTION --- */}
        <section
          id="confianca"
          className="scroll-mt-20 py-20 bg-white border-t border-slate-200"
        >
          <div className="container mx-auto px-4 max-w-6xl space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                <ShieldCheck className="h-3.5 w-3.5" /> Feito para a rotina real
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                Clareza financeira do primeiro mês ao longo prazo
              </h2>
              <p className="text-slate-600 text-lg">
                Veja como diferentes perfis de casais e investidores usam o
                FinTogether no dia a dia.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7 space-y-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                  Casais que dividem a casa
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  Fim do &ldquo;quanto eu te devo esse mês?&rdquo;
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Aluguel, supermercado e contas fixas ficam no Workspace do
                  Casal com autoria automática e Acerto de Contas 50/50 ou
                  proporcional, enquanto cada um mantém seu espaço privado.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7 space-y-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
                  Quem tem vários cartões e parcelas
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  Previsibilidade antes da fatura fechar
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Acompanhe faturas em aberto, limite disponível e todas as
                  parcelas futuras (ex.: 4/12 pagas) com alertas por e-mail no
                  dia do vencimento.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7 space-y-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                  Quem constrói patrimônio
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  Metas do casal + Carteira B3 e Cripto
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Combine reserva para viagem ou imóvel com preço médio e
                  cotações automáticas de ações, FIIs, Bitcoin e dólar no mesmo
                  painel.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 flex items-start gap-3">
                <Lock className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Sem senha bancária
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Lançamento rápido, recorrências ou OFX oficial
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    LGPD & Dados Seus
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    HTTPS/TLS, exportação PDF/Excel e exclusão em 1 clique{" "}
                    <a
                      href={`${appDomain}/privacy`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline text-indigo-600 hover:text-indigo-700 font-medium"
                    >
                      (ver política)
                    </a>
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 flex items-start gap-3">
                <CreditCard className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Checkout Stripe (PCI-DSS)
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Não armazenamos dados do cartão · 7 dias de garantia
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 flex items-start gap-3">
                <Smartphone className="h-5 w-5 text-cyan-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Web + PWA Mobile
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Instale no iPhone e Android sem ocupar memória
                  </p>
                </div>
              </div>
            </div>

            {/* Bloco Transparente: Quem constrói o FinTogether */}
            <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 sm:p-9">
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 min-w-0 space-y-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-bold">
                    Transparência de quem constrói
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    Construído por engenharia brasileira, sem vender seus dados
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    O FinTogether é desenvolvido e mantido pela{" "}
                    <strong className="text-slate-900">G3S Tecnologia</strong>{" "}
                    (Fortaleza/CE). Nasceu de uma dor real: organizar a casa em
                    casal sem depender de planilhas quebradas no fim de semana,
                    sem misturar o dinheiro pessoal de cada um e sem entregar
                    senhas bancárias para terceiros.
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Nosso modelo é 100% transparente por assinatura — você sabe
                    exatamente quanto custa, testa o Modo Casal por 14 dias sem
                    cartão e fala direto com quem desenvolve o produto sempre
                    que precisar.
                  </p>
                </div>

                <div className="lg:col-span-5 min-w-0 grid gap-3 text-xs">
                  <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-900 text-sm">
                        Zero venda de dados ou anúncios
                      </p>
                      <p className="text-slate-600 mt-0.5">
                        Receita 100% vinda das assinaturas, com conformidade
                        LGPD e exportação livre em PDF/Excel.
                      </p>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-start gap-3">
                    <Users2 className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-900 text-sm">
                        Suporte humano direto
                      </p>
                      <p className="text-slate-600 mt-0.5">
                        Dúvida ou sugestão? Fale direto em{" "}
                        <a
                          href="mailto:contato@fintogether.com.br"
                          className="font-semibold text-indigo-600 underline hover:text-indigo-700"
                        >
                          contato@fintogether.com.br
                        </a>{" "}
                        (resposta em até 1 dia útil).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA contextual pós-cenários de uso */}
            <div className="text-center pt-2 space-y-2.5">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto min-h-12 h-auto py-3 px-5 sm:px-7 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md shadow-indigo-600/20"
              >
                <a
                  href={familyUrl}
                  onClick={() =>
                    trackEvent("cta_click", {
                      location: "confianca",
                      plan: "FAMILY",
                      billing: billingCycle,
                      action: "trial_14d",
                    })
                  }
                >
                  Começar 14 Dias Grátis no Modo Casal
                  <ArrowRight className="ml-1.5 h-4 w-4 shrink-0" />
                </a>
              </Button>
              <p className="text-xs text-slate-600">
                14 dias completos sem cartão · Convide seu parceiro(a) em 1
                minuto
              </p>
            </div>
          </div>
        </section>

        {/* --- PRICING SECTION --- */}
        <section
          id="pricing"
          className="scroll-mt-20 py-24 bg-white border-t border-slate-200"
        >
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                Planos transparentes que cabem no bolso
              </h2>
              <p className="text-slate-600 text-lg">
                Menos de R$ 0,50 por dia para cada pessoa do casal ter clareza
                financeira total.
              </p>

              {/* Toggle Mensal / Anual */}
              <div className="pt-2 flex justify-center">
                <div
                  role="group"
                  aria-label="Periodicidade da cobrança"
                  className="bg-slate-100 p-1.5 rounded-full inline-flex flex-wrap items-center justify-center gap-1 border border-slate-200 max-w-full"
                >
                  <button
                    type="button"
                    aria-pressed={billingCycle === "MONTHLY"}
                    onClick={() => handleBillingChange("MONTHLY")}
                    className={`px-4 sm:px-5 py-2 rounded-full text-xs font-bold transition-all ${
                      billingCycle === "MONTHLY"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Mensal
                  </button>
                  <button
                    type="button"
                    aria-pressed={billingCycle === "YEARLY"}
                    onClick={() => handleBillingChange("YEARLY")}
                    className={`px-4 sm:px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 sm:gap-2 ${
                      billingCycle === "YEARLY"
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Anual
                    <span className="bg-emerald-100 text-emerald-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full whitespace-nowrap">
                      2 MESES GRÁTIS
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mt-8">
              {/* STARTER */}
              <div className="rounded-3xl border border-slate-200 bg-white p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Starter</h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Para organizar suas contas pessoais sozinho — ou continuar
                    grátis após o teste do Modo Casal.
                  </p>
                  <div className="mt-6">
                    <span className="text-4xl font-extrabold text-slate-900">
                      R$ 0
                    </span>
                    <span className="text-sm text-slate-600">/mês</span>
                    <p className="text-xs text-slate-500 mt-1">
                      Grátis para sempre • Sem cartão
                    </p>
                  </div>

                  <ul className="space-y-3 mt-8 text-sm text-slate-700">
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>Até 2 contas bancárias/carteira</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>Até 1 cartão de crédito</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>Até 3 assinaturas/recorrências</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>Até 1 meta financeira ativa</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>1 usuário (uso individual)</span>
                    </li>
                  </ul>
                </div>

                <Button
                  asChild
                  variant="outline"
                  className="w-full mt-8 h-12 rounded-xl font-semibold"
                >
                  <a
                    href={starterUrl}
                    onClick={() =>
                      trackEvent("cta_click", {
                        location: "pricing",
                        plan: "STARTER",
                        billing: billingCycle,
                      })
                    }
                  >
                    Começar Grátis (Individual)
                  </a>
                </Button>
              </div>

              {/* PRO INDIVIDUAL */}
              <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Crown className="h-5 w-5 text-slate-700" />
                    <h3 className="text-xl font-bold text-slate-900">
                      Pro Individual
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Para quem quer controle individual sem limites, OFX e
                    carteira de investimentos.
                  </p>
                  <div className="mt-6">
                    <span className="text-4xl font-extrabold text-slate-900">
                      {billingCycle === "YEARLY" ? "R$ 15,83" : "R$ 19,90"}
                    </span>
                    <span className="text-sm text-slate-600">/mês</span>
                    <p className="text-xs text-slate-500 mt-1">
                      {billingCycle === "YEARLY"
                        ? "R$ 190,00 cobrados anualmente (2 meses grátis)"
                        : "R$ 19,90 cobrados mensalmente"}
                    </p>
                  </div>

                  <ul className="space-y-3 mt-8 text-sm text-slate-700">
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-slate-700 shrink-0" />
                      <span>
                        <strong>Contas e Cartões ilimitados</strong>
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-slate-700 shrink-0" />
                      <span>
                        <strong>Importação OFX ilimitada</strong>
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-slate-700 shrink-0" />
                      <span>
                        <strong>Carteira de Investimentos</strong> (B3, FIIs,
                        Cripto)
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-slate-700 shrink-0" />
                      <span>Metas e Assinaturas ilimitadas</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-slate-700 shrink-0" />
                      <span>Até 3 Workspaces individuais</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 space-y-2">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full h-12 rounded-xl border-slate-300 bg-white hover:bg-slate-100 text-slate-900 font-semibold"
                  >
                    <a
                      href={proUrl}
                      onClick={() =>
                        trackEvent("cta_click", {
                          location: "pricing",
                          plan: "PRO",
                          billing: billingCycle,
                        })
                      }
                    >
                      Escolher Pro Individual
                    </a>
                  </Button>
                  <p className="text-[11px] text-center text-slate-500">
                    Cartão via Stripe · 7 dias de garantia · Cancele em 1 clique
                  </p>
                </div>
              </div>

              {/* CASAL & FAMÍLIA */}
              <div className="rounded-3xl border-2 border-indigo-600 bg-gradient-to-b from-indigo-50/70 to-white p-8 flex flex-col justify-between relative shadow-xl">
                <div className="absolute -top-3.5 right-6">
                  <span className="bg-indigo-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    Recomendado para Casais
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <Users2 className="h-5 w-5 text-indigo-600" />
                    <h3 className="text-xl font-bold text-slate-900">
                      Casal & Família
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Para dividir a casa sem briga: 1 assinatura cobre o casal
                    (ou até 5 pessoas).
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                    <Sparkles className="h-3.5 w-3.5" />
                    14 dias grátis automáticos (sem cartão)
                  </div>
                  <div className="mt-4">
                    <span className="text-4xl font-extrabold text-indigo-600">
                      {billingCycle === "YEARLY" ? "R$ 24,16" : "R$ 29,90"}
                    </span>
                    <span className="text-sm text-slate-600">/mês</span>
                    <p className="text-xs text-slate-600 mt-1">
                      {billingCycle === "YEARLY"
                        ? "R$ 290,00/ano após o teste (2 meses grátis)"
                        : "R$ 29,90/mês após o teste · Sem fidelidade"}
                    </p>
                  </div>

                  <ul className="space-y-3 mt-7 text-sm text-slate-800">
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                      <span>
                        <strong>Tudo do plano Pro Individual incluso</strong>
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                      <span>
                        <strong>Até 5 membros no Workspace</strong> com logins
                        próprios
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                      <span>
                        <strong>Acerto de Contas do Casal</strong> (50/50 ou
                        proporcional, Copiar Pix e mês acertado)
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                      <span>
                        <strong>Visão &ldquo;Meu, Seu e Nosso&rdquo;</strong> +
                        Safe-to-Spend e Score 0–100
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                      <span>Workspaces compartilhados e pessoais ilimitados</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 space-y-2">
                  <Button
                    asChild
                    className="w-full h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-md shadow-indigo-600/20"
                  >
                    <a
                      href={familyUrl}
                      onClick={() =>
                        trackEvent("cta_click", {
                          location: "pricing",
                          plan: "FAMILY",
                          billing: billingCycle,
                          action: "trial_14d",
                        })
                      }
                    >
                      Testar 14 Dias Grátis (Sem Cartão)
                    </a>
                  </Button>
                  <p className="text-[11px] text-center text-slate-600">
                    Sem cobrança automática · Volta ao Starter se não assinar
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl bg-slate-50 border border-slate-200 px-5 py-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-600">
              <span className="flex items-center gap-1.5 font-medium text-slate-800">
                <Users2 className="h-4 w-4 text-indigo-600" />1 assinatura cobre
                o casal inteiro (até 5 membros)
              </span>
              <span className="flex items-center gap-1.5">
                <CreditCard className="h-4 w-4 text-blue-600" />
                Pagamento no cartão de crédito via Stripe
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Garantia de reembolso de 7 dias após assinar · Cancele em 1
                clique
              </span>
            </div>
          </div>
        </section>

        {/* --- FAQ SECTION --- */}
        <section
          id="faq"
          className="scroll-mt-20 py-20 bg-slate-50 border-t border-slate-200"
        >
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-center mb-12 space-y-3">
              <h2 className="text-3xl font-extrabold text-slate-900">
                Perguntas Frequentes
              </h2>
              <p className="text-slate-600">
                Tire suas dúvidas antes de criar sua conta gratuita.
              </p>
            </div>

            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                const buttonId = `faq-button-${idx}`;
                const panelId = `faq-panel-${idx}`;
                return (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
                  >
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => {
                        const nextOpen = isOpen ? null : idx;
                        setOpenFaq(nextOpen);
                        if (nextOpen !== null) {
                          trackEvent("faq_open", { question_index: idx });
                        }
                      }}
                      className="w-full px-6 py-4 text-left flex items-center justify-between font-bold text-slate-900 hover:bg-slate-50 transition-colors"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 text-slate-400 shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3"
                      >
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- FINAL CTA SECTION --- */}
        <section className="py-24 px-4 bg-slate-900 text-center">
          <div className="container mx-auto max-w-2xl space-y-6">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-white">
              Prontos para alinhar o futuro financeiro de vocês?
            </h2>
            <p className="text-slate-300 text-lg">
              Crie sua conta em menos de 1 minuto, teste o Modo Casal grátis por
              14 dias sem cartão e convide quem constrói o futuro ao seu lado.
            </p>
            <div className="space-y-3">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto min-h-14 h-auto py-3.5 px-6 sm:px-10 bg-indigo-600 hover:bg-indigo-500 text-white text-base sm:text-lg font-bold rounded-full shadow-lg"
              >
                <a
                  href={familyUrl}
                  onClick={() =>
                    trackEvent("cta_click", {
                      location: "final_cta",
                      plan: "FAMILY",
                      billing: billingCycle,
                      action: "trial_14d",
                    })
                  }
                >
                  Testar Modo Casal Grátis (14 dias)
                  <ArrowRight className="ml-1.5 h-5 w-5 shrink-0" />
                </a>
              </Button>
              <p className="text-xs text-slate-400">
                Sem cartão agora · Sem cobrança automática · Cancele em 1 clique
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 text-sm">
        <div className="container mx-auto px-4 max-w-6xl py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Coluna 1: Marca e Posicionamento */}
            <div className="lg:col-span-4 space-y-4">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo("/");
                }}
                className="inline-flex items-center gap-2.5 font-extrabold text-lg text-white"
              >
                <div className="bg-indigo-600 h-8 w-8 rounded-lg text-white flex items-center justify-center text-xs font-extrabold shadow-sm shadow-indigo-600/30">
                  FT
                </div>
                <span>FinTogether</span>
              </a>
              <p className="text-slate-400 leading-relaxed max-w-sm">
                Gestão financeira compartilhada para casais e famílias. Clareza
                total do seu dinheiro com a visão{" "}
                <span className="text-slate-200 font-medium">
                  Meu, Seu e Nosso
                </span>{" "}
                em tempo real.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 border border-slate-800 px-3 py-1 text-xs text-slate-300">
                  <Lock className="h-3 w-3 text-indigo-400" /> Sem senha
                  bancária
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 border border-slate-800 px-3 py-1 text-xs text-slate-300">
                  <ShieldCheck className="h-3 w-3 text-emerald-400" /> LGPD &
                  Stripe
                </span>
              </div>
            </div>

            {/* Coluna 2: Produto */}
            <div className="lg:col-span-2 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Produto
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="#comparativo"
                    className="hover:text-white transition-colors"
                  >
                    Por que FinTogether
                  </a>
                </li>
                <li>
                  <a
                    href="#como-funciona"
                    className="hover:text-white transition-colors"
                  >
                    Como funciona
                  </a>
                </li>
                <li>
                  <a
                    href="#features"
                    className="hover:text-white transition-colors"
                  >
                    Recursos
                  </a>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="hover:text-white transition-colors"
                  >
                    Planos & Preços
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    Dúvidas Frequentes
                  </a>
                </li>
                <li>
                  <a
                    href={loginUrl}
                    onClick={() =>
                      trackEvent("cta_click", {
                        location: "footer",
                        action: "login",
                      })
                    }
                    className="hover:text-white transition-colors"
                  >
                    Entrar na Conta
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 3: Guias & Soluções */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Guias & Soluções
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={CALCULATOR_SLUG}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(CALCULATOR_SLUG);
                    }}
                    className="hover:text-white transition-colors text-emerald-300 hover:text-emerald-200 font-medium"
                  >
                    Calculadora de Divisão do Casal (Grátis)
                  </a>
                </li>
                <li>
                  <a
                    href="/controle-financeiro-casal"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo("/controle-financeiro-casal");
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Controle Financeiro para Casal
                  </a>
                </li>
                <li>
                  <a
                    href="/conta-conjunta-online"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo("/conta-conjunta-online");
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Conta Conjunta Online
                  </a>
                </li>
                <li>
                  <a
                    href="/planilha-financeira-casal"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo("/planilha-financeira-casal");
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Alternativa à Planilha de Casal
                  </a>
                </li>
                <li>
                  <a
                    href="/acerto-de-contas-casal"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo("/acerto-de-contas-casal");
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Acerto de Contas do Casal
                  </a>
                </li>
                <li>
                  <a
                    href="/cartao-de-credito-compartilhado"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo("/cartao-de-credito-compartilhado");
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Cartão de Crédito Compartilhado
                  </a>
                </li>
                <li>
                  <a
                    href="/importar-ofx-controle-financeiro"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo("/importar-ofx-controle-financeiro");
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Importar Extrato OFX
                  </a>
                </li>
                <li>
                  <a
                    href={starterUrl}
                    onClick={() =>
                      trackEvent("cta_click", {
                        location: "footer",
                        plan: "STARTER",
                      })
                    }
                    className="hover:text-white transition-colors"
                  >
                    Começar Grátis (Starter)
                  </a>
                </li>
                <li>
                  <a
                    href={familyUrl}
                    onClick={() =>
                      trackEvent("cta_click", {
                        location: "footer",
                        plan: "FAMILY",
                        billing: billingCycle,
                      })
                    }
                    className="hover:text-white transition-colors text-indigo-300 hover:text-indigo-200 font-medium"
                  >
                    Plano Casal & Família →
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 4: Legal & Contato */}
            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Legal & Suporte
              </h3>
              <ul className="space-y-2.5 text-slate-300">
                <li>
                  <a
                    href={`${appDomain}/terms`}
                    className="hover:text-white transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Termos de Uso
                  </a>
                </li>
                <li>
                  <a
                    href={`${appDomain}/privacy`}
                    className="hover:text-white transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Política de Privacidade (LGPD)
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:contato@fintogether.com.br"
                    className="hover:text-white transition-colors"
                  >
                    contato@fintogether.com.br
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:privacidade@fintogether.com.br"
                    className="hover:text-white transition-colors text-xs text-slate-400 break-all"
                  >
                    DPO / Privacidade: privacidade@fintogether.com.br
                  </a>
                </li>
                <li className="text-xs text-slate-400 pt-1 leading-relaxed">
                  Suporte por e-mail em até 1 dia útil • 14 dias grátis no Modo
                  Casal (sem cartão) • Garantia de 7 dias após assinar.
                </li>
              </ul>
            </div>
          </div>

          {/* Barra Inferior */}
          <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} FinTogether • Operado por G3S
              Tecnologia — Fortaleza/CE, Brasil. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Serviços operacionais
              </span>
              <span>•</span>
              <span>Pagamentos via Stripe (Cartão)</span>
            </div>
          </div>
        </div>
      </footer>

      {/* --- MODAL DE VÍDEO DEMONSTRAÇÃO --- */}
      {isVideoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsVideoModalOpen(false);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="bg-indigo-600 text-white font-extrabold h-7 w-7 rounded-lg flex items-center justify-center text-xs">
                  FT
                </div>
                <div>
                  <h3
                    id="video-modal-title"
                    className="text-sm sm:text-base font-bold text-white"
                  >
                    FinTogether em Ação (18s)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Veja como é simples e sem atrito gerenciar finanças a dois
                  </p>
                </div>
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

            <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-slate-800 shadow-inner">
              <video
                src="/brag.mp4"
                poster="/brag.jpg"
                controls
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <span className="text-xs text-slate-300">
                14 dias grátis no Modo Casal · Sem cartão e sem cobrança
                automática
              </span>
              <Button
                asChild
                className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl"
              >
                <a
                  href={familyUrl}
                  onClick={() =>
                    trackEvent("cta_click", {
                      location: "video_modal",
                      plan: "FAMILY",
                      billing: billingCycle,
                      action: "trial_14d",
                    })
                  }
                >
                  Testar 14 Dias Grátis Agora
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
