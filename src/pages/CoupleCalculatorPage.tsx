import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  buildAppUrl,
  getAppDomain,
  setupScrollDepthTracking,
  trackEvent,
} from "@/lib/analytics";
import {
  ArrowLeft,
  ArrowRight,
  ArrowRightLeft,
  Calculator,
  Check,
  Copy,
  Lock,
  MessageCircle,
  Plus,
  RotateCcw,
  Scale,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";

export const CALCULATOR_SLUG = "/calculadora-divisao-despesas-casal";

type SplitMode = "PROPORTIONAL" | "EQUAL" | "CUSTOM";
type Payer = "P1" | "P2";

interface ExpenseItem {
  id: string;
  label: string;
  amount: string;
  paidBy: Payer;
}

interface CoupleCalculatorPageProps {
  onNavigate: (path: string) => void;
}

const DEFAULT_EXPENSES: ExpenseItem[] = [
  { id: "exp-1", label: "Aluguel + Condomínio", amount: "2200", paidBy: "P1" },
  { id: "exp-2", label: "Supermercado", amount: "1100", paidBy: "P2" },
  { id: "exp-3", label: "Energia + Água", amount: "420", paidBy: "P1" },
  { id: "exp-4", label: "Internet + Streaming", amount: "280", paidBy: "P2" },
];

const CALCULATOR_FAQS = [
  {
    q: "Qual a diferença entre divisão 50/50 e divisão proporcional à renda?",
    a: "Na divisão 50/50, cada pessoa paga metade das despesas da casa, independente do salário. Na divisão proporcional à renda, quem ganha mais cobre uma fatia proporcionalmente maior — assim os dois comprometem exatamente a mesma porcentagem da própria renda com as contas da casa.",
  },
  {
    q: "Como calcular a divisão proporcional de despesas do casal?",
    a: "Some as rendas líquidas dos dois para obter a renda total do casal. Divida a renda de cada pessoa pela renda total para encontrar o percentual justo (ex.: R$ 6.000 e R$ 4.000 resultam em 60% e 40%). Depois, aplique esse percentual sobre o total de despesas compartilhadas e compare com o que cada um já pagou no mês.",
  },
  {
    q: "Preciso criar conta ou informar meus dados bancários para usar a calculadora?",
    a: "Não! A calculadora é 100% gratuita e funciona direto no seu navegador, sem salvar seus números em servidor. Se quiser automatizar o cálculo todo mês sem precisar redigitar, você pode testar o FinTogether grátis por 14 dias sem cartão.",
  },
  {
    q: "Como o FinTogether faz esse acerto automaticamente todo mês?",
    a: "No FinTogether, cada pessoa tem seu próprio login e um Workspace Pessoal privado. Ao criar a conta pelo Modo Casal, os 14 dias grátis ativam automaticamente (sem cartão) com conta e categorias prontas. Tudo que vocês lançarem no Workspace do Casal já identifica quem pagou e abre na tela dedicada de Acerto do Casal com cálculo 50/50 ou proporcional, Copiar Pix em 1 clique (chave opcional e privada) e botão de mês acertado.",
  },
];

function parseMoney(raw: string): number {
  const cleaned = raw.replace(/[^\d.,]/g, "").trim();
  if (!cleaned) return 0;

  const hasComma = cleaned.includes(",");
  const hasDot = cleaned.includes(".");

  let normalized = cleaned;
  if (hasComma && hasDot) {
    if (cleaned.lastIndexOf(",") > cleaned.lastIndexOf(".")) {
      normalized = cleaned.replace(/\./g, "").replace(",", ".");
    } else {
      normalized = cleaned.replace(/,/g, "");
    }
  } else if (hasComma) {
    normalized = cleaned.replace(",", ".");
  }

  const parsed = Number.parseFloat(normalized);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function formatBrl(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number.isFinite(value) ? value : 0);
}

export function CoupleCalculatorPage({
  onNavigate,
}: CoupleCalculatorPageProps) {
  const [name1, setName1] = useState("Lucas");
  const [name2, setName2] = useState("Marina");
  const [income1, setIncome1] = useState("6000");
  const [income2, setIncome2] = useState("4000");
  const [splitMode, setSplitMode] = useState<SplitMode>("PROPORTIONAL");
  const [customPct1, setCustomPct1] = useState(60);
  const [expenses, setExpenses] = useState<ExpenseItem[]>(DEFAULT_EXPENSES);
  const [copied, setCopied] = useState(false);

  const appDomain = getAppDomain();
  const trialUrl = buildAppUrl(
    "/register",
    {
      plan: "FAMILY",
      billing: "YEARLY",
    },
    {
      utm_source: "calculadora",
      utm_medium: "ferramenta",
      utm_campaign: "divisao_casal",
    }
  );

  useEffect(() => {
    const canonicalUrl = `https://fintogether.com.br${CALCULATOR_SLUG}`;
    const metaTitle =
      "Calculadora de Divisão de Despesas do Casal (50/50 ou Proporcional) — FinTogether";
    const metaDesc =
      "Calcule grátis quanto cada pessoa deve pagar nas contas da casa: divisão 50/50, proporcional à renda ou personalizada, com valor exato do acerto no fim do mês.";

    document.title = metaTitle;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", metaDesc);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", canonicalUrl);

    const ogUpdates: Array<[string, string]> = [
      ['meta[property="og:title"]', metaTitle],
      ['meta[property="og:description"]', metaDesc],
      ['meta[property="og:url"]', canonicalUrl],
    ];
    for (const [selector, content] of ogUpdates) {
      document.querySelector(selector)?.setAttribute("content", content);
    }

    const schemaId = "ft-calculator-jsonld";
    document.getElementById(schemaId)?.remove();
    const script = document.createElement("script");
    script.id = schemaId;
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebApplication",
          name: "Calculadora de Divisão de Despesas do Casal — FinTogether",
          url: canonicalUrl,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Web",
          inLanguage: "pt-BR",
          isAccessibleForFree: true,
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "BRL",
          },
        },
        {
          "@type": "FAQPage",
          mainEntity: CALCULATOR_FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.a,
            },
          })),
        },
      ],
    });
    document.head.appendChild(script);

    trackEvent("seo_page_view", { page: CALCULATOR_SLUG });
    const cleanupScroll = setupScrollDepthTracking(CALCULATOR_SLUG);

    return () => {
      cleanupScroll();
      document.getElementById(schemaId)?.remove();
    };
  }, []);

  const displayName1 = name1.trim() || "Pessoa 1";
  const displayName2 = name2.trim() || "Pessoa 2";

  const calculation = useMemo(() => {
    const inc1 = parseMoney(income1);
    const inc2 = parseMoney(income2);
    const totalIncome = inc1 + inc2;

    let pct1 = 50;
    if (splitMode === "PROPORTIONAL") {
      pct1 = totalIncome > 0 ? (inc1 / totalIncome) * 100 : 50;
    } else if (splitMode === "CUSTOM") {
      pct1 = Math.min(95, Math.max(5, customPct1));
    }
    const pct2 = 100 - pct1;

    let paid1 = 0;
    let paid2 = 0;
    for (const item of expenses) {
      const value = parseMoney(item.amount);
      if (item.paidBy === "P1") {
        paid1 += value;
      } else {
        paid2 += value;
      }
    }

    const totalExpenses = paid1 + paid2;
    const share1 = (totalExpenses * pct1) / 100;
    const share2 = totalExpenses - share1;

    // Positive diff1 means P1 paid MORE than their fair share (P2 owes P1)
    const diff1 = paid1 - share1;
    const transferAmount = Math.abs(diff1);
    const settled = transferAmount < 0.01;
    const fromName = diff1 > 0 ? displayName2 : displayName1;
    const toName = diff1 > 0 ? displayName1 : displayName2;

    const incomeRatio1 = inc1 > 0 ? (share1 / inc1) * 100 : null;
    const incomeRatio2 = inc2 > 0 ? (share2 / inc2) * 100 : null;

    return {
      inc1,
      inc2,
      totalIncome,
      pct1,
      pct2,
      paid1,
      paid2,
      totalExpenses,
      share1,
      share2,
      transferAmount,
      settled,
      fromName,
      toName,
      incomeRatio1,
      incomeRatio2,
    };
  }, [income1, income2, splitMode, customPct1, expenses, displayName1, displayName2]);

  const handleModeChange = (mode: SplitMode) => {
    setSplitMode(mode);
    trackEvent("calculator_mode_change", { mode });
  };

  const handleAddExpense = () => {
    setExpenses((prev) => [
      ...prev,
      {
        id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        label: "",
        amount: "",
        paidBy: prev.length % 2 === 0 ? "P1" : "P2",
      },
    ]);
  };

  const handleUpdateExpense = (
    id: string,
    patch: Partial<Omit<ExpenseItem, "id">>
  ) => {
    setExpenses((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleRemoveExpense = (id: string) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  const handleReset = () => {
    setName1("Lucas");
    setName2("Marina");
    setIncome1("6000");
    setIncome2("4000");
    setSplitMode("PROPORTIONAL");
    setCustomPct1(60);
    setExpenses(DEFAULT_EXPENSES);
  };

  const handleClearValues = () => {
    setExpenses([{ id: `exp-${Date.now()}`, label: "", amount: "", paidBy: "P1" }]);
  };

  const buildSummaryText = () => {
    const modeLabel =
      splitMode === "EQUAL"
        ? "Divisão 50/50"
        : splitMode === "PROPORTIONAL"
          ? `Proporcional à renda (${Math.round(calculation.pct1)}% / ${Math.round(calculation.pct2)}%)`
          : `Divisão personalizada (${Math.round(calculation.pct1)}% / ${Math.round(calculation.pct2)}%)`;

    const settlementLine = calculation.settled
      ? "Tudo equilibrado! Ninguém precisa transferir nada este mês."
      : `Acerto do mês: ${calculation.fromName} transfere ${formatBrl(calculation.transferAmount)} para ${calculation.toName}.`;

    return [
      `📊 Acerto de Contas do Casal (${modeLabel})`,
      `• Total da casa: ${formatBrl(calculation.totalExpenses)}`,
      `• ${displayName1}: pagou ${formatBrl(calculation.paid1)} | cota justa ${formatBrl(calculation.share1)} (${Math.round(calculation.pct1)}%)`,
      `• ${displayName2}: pagou ${formatBrl(calculation.paid2)} | cota justa ${formatBrl(calculation.share2)} (${Math.round(calculation.pct2)}%)`,
      `✅ ${settlementLine}`,
      "",
      `Calculado grátis em https://fintogether.com.br${CALCULATOR_SLUG}`,
    ].join("\n");
  };

  const handleShareWhatsApp = () => {
    trackEvent("calculator_share_whatsapp", { mode: splitMode });
    const url = `https://wa.me/?text=${encodeURIComponent(buildSummaryText())}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopySummary = async () => {
    trackEvent("calculator_copy_result", { mode: splitMode });
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-clip">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-lg border-b border-slate-200/80">
        <div className="container mx-auto px-3 sm:px-4 h-16 flex items-center justify-between gap-2 max-w-6xl">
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
              Voltar ao início
            </a>
            <Button
              asChild
              size="sm"
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold px-2.5 sm:px-3.5 whitespace-nowrap shrink-0"
            >
              <a
                href={trialUrl}
                onClick={() =>
                  trackEvent("cta_click", {
                    location: "calculator_header",
                    page: CALCULATOR_SLUG,
                    plan: "FAMILY",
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

      <main className="container mx-auto px-4 py-12 max-w-6xl space-y-14">
        {/* Hero da Ferramenta */}
        <section className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-200 px-3.5 py-1 text-xs font-bold text-indigo-700">
            <Calculator className="h-3.5 w-3.5" />
            Ferramenta 100% Gratuita · Sem Cadastro
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Calculadora de Divisão de Despesas do Casal
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Descubra em segundos quanto cada pessoa deve pagar nas contas da
            casa — em divisão{" "}
            <strong className="text-slate-800">proporcional à renda</strong>,{" "}
            <strong className="text-slate-800">50/50</strong> ou personalizada —
            e o valor exato para acertar o mês sem planilhas.
          </p>
        </section>

        {/* Calculadora Interativa */}
        <section
          aria-label="Calculadora interativa de despesas do casal"
          className="grid lg:grid-cols-12 gap-6 items-start"
        >
          {/* Coluna Esquerda: Inputs */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            {/* Bloco 1: Casal & Regra de Divisão */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Scale className="h-5 w-5 text-indigo-600" />
                  1. Como vocês querem dividir?
                </h2>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Restaurar exemplo
                </button>
              </div>

              {/* Seletor de Modo */}
              <div
                role="group"
                aria-label="Regra de divisão do casal"
                className="grid grid-cols-1 sm:grid-cols-3 gap-2"
              >
                <button
                  type="button"
                  aria-pressed={splitMode === "PROPORTIONAL"}
                  onClick={() => handleModeChange("PROPORTIONAL")}
                  className={`rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                    splitMode === "PROPORTIONAL"
                      ? "border-indigo-600 bg-indigo-50 text-indigo-900 ring-1 ring-indigo-600"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <div className="text-xs font-bold">Proporcional à renda</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Mais justo quando os salários diferem
                  </div>
                </button>
                <button
                  type="button"
                  aria-pressed={splitMode === "EQUAL"}
                  onClick={() => handleModeChange("EQUAL")}
                  className={`rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                    splitMode === "EQUAL"
                      ? "border-indigo-600 bg-indigo-50 text-indigo-900 ring-1 ring-indigo-600"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <div className="text-xs font-bold">50 / 50 (Igual)</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Cada um arca com metade do total
                  </div>
                </button>
                <button
                  type="button"
                  aria-pressed={splitMode === "CUSTOM"}
                  onClick={() => handleModeChange("CUSTOM")}
                  className={`rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                    splitMode === "CUSTOM"
                      ? "border-indigo-600 bg-indigo-50 text-indigo-900 ring-1 ring-indigo-600"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <div className="text-xs font-bold">Personalizado (%)</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Defina o acordo (ex.: 70/30)
                  </div>
                </button>
              </div>

              {/* Nomes e Rendas */}
              <div className="grid sm:grid-cols-2 gap-4 pt-1">
                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-3">
                  <div className="space-y-1">
                    <label
                      htmlFor="calc-name-1"
                      className="text-xs font-semibold text-slate-700"
                    >
                      Nome — Pessoa 1
                    </label>
                    <input
                      id="calc-name-1"
                      type="text"
                      value={name1}
                      onChange={(e) => setName1(e.target.value)}
                      maxLength={30}
                      placeholder="Ex.: Lucas"
                      className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  {splitMode === "PROPORTIONAL" && (
                    <div className="space-y-1">
                      <label
                        htmlFor="calc-income-1"
                        className="text-xs font-semibold text-slate-700"
                      >
                        Renda líquida mensal (R$)
                      </label>
                      <input
                        id="calc-income-1"
                        type="text"
                        inputMode="decimal"
                        value={income1}
                        onChange={(e) => setIncome1(e.target.value)}
                        placeholder="Ex.: 6000"
                        className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  )}
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-3">
                  <div className="space-y-1">
                    <label
                      htmlFor="calc-name-2"
                      className="text-xs font-semibold text-slate-700"
                    >
                      Nome — Pessoa 2
                    </label>
                    <input
                      id="calc-name-2"
                      type="text"
                      value={name2}
                      onChange={(e) => setName2(e.target.value)}
                      maxLength={30}
                      placeholder="Ex.: Marina"
                      className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  {splitMode === "PROPORTIONAL" && (
                    <div className="space-y-1">
                      <label
                        htmlFor="calc-income-2"
                        className="text-xs font-semibold text-slate-700"
                      >
                        Renda líquida mensal (R$)
                      </label>
                      <input
                        id="calc-income-2"
                        type="text"
                        inputMode="decimal"
                        value={income2}
                        onChange={(e) => setIncome2(e.target.value)}
                        placeholder="Ex.: 4000"
                        className="w-full h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  )}
                </div>
              </div>

              {splitMode === "CUSTOM" && (
                <div className="rounded-xl bg-indigo-50/70 border border-indigo-200/80 p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-indigo-900">
                    <span>
                      {displayName1}: {customPct1}%
                    </span>
                    <span>
                      {displayName2}: {100 - customPct1}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={90}
                    step={5}
                    value={customPct1}
                    onChange={(e) => setCustomPct1(Number(e.target.value))}
                    aria-label="Percentual da Pessoa 1"
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                </div>
              )}
            </div>

            {/* Bloco 2: Despesas Compartilhadas */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    2. Despesas compartilhadas da casa no mês
                  </h2>
                  <p className="text-xs text-slate-500">
                    Informe o valor e marque quem pagou cada conta.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClearValues}
                  className="text-xs font-semibold text-slate-500 hover:text-rose-600 transition-colors cursor-pointer"
                >
                  Limpar lista
                </button>
              </div>

              <div className="space-y-3">
                {expenses.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-12 gap-2 items-center rounded-xl border border-slate-200/90 bg-slate-50/60 p-2.5"
                  >
                    <input
                      type="text"
                      value={item.label}
                      onChange={(e) =>
                        handleUpdateExpense(item.id, { label: e.target.value })
                      }
                      placeholder="Ex.: Mercado, Aluguel..."
                      aria-label="Descrição da despesa"
                      className="col-span-12 sm:col-span-5 min-w-0 h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <input
                      type="text"
                      inputMode="decimal"
                      value={item.amount}
                      onChange={(e) =>
                        handleUpdateExpense(item.id, { amount: e.target.value })
                      }
                      placeholder="R$ 0,00"
                      aria-label="Valor da despesa"
                      className="col-span-5 sm:col-span-3 min-w-0 h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <select
                      value={item.paidBy}
                      onChange={(e) =>
                        handleUpdateExpense(item.id, {
                          paidBy: e.target.value as Payer,
                        })
                      }
                      aria-label="Quem pagou esta despesa"
                      className="col-span-5 sm:col-span-3 min-w-0 h-9 rounded-lg border border-slate-300 bg-white px-2 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="P1">Pago por {displayName1}</option>
                      <option value="P2">Pago por {displayName2}</option>
                    </select>
                    <div className="col-span-2 sm:col-span-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleRemoveExpense(item.id)}
                        disabled={expenses.length <= 1}
                        aria-label="Remover despesa"
                        className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 disabled:opacity-30 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={handleAddExpense}
                className="w-full h-10 rounded-xl border-dashed border-slate-300 text-slate-700 hover:text-indigo-700 hover:border-indigo-300 font-semibold"
              >
                <Plus className="h-4 w-4 mr-1.5" />
                Adicionar outra despesa da casa
              </Button>
            </div>
          </div>

          {/* Coluna Direita: Resultado em Tempo Real */}
          <div className="lg:col-span-5 min-w-0 space-y-5 lg:sticky lg:top-20">
            <div className="bg-slate-900 text-white rounded-3xl p-5 sm:p-7 shadow-xl border border-slate-800 space-y-5">
              <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                    Resultado do Acerto
                  </span>
                  <div className="text-2xl sm:text-3xl font-extrabold mt-0.5">
                    {formatBrl(calculation.totalExpenses)}
                  </div>
                  <p className="text-xs text-slate-400">
                    Total compartilhado da casa no mês
                  </p>
                </div>
                <span className="rounded-full bg-indigo-500/20 border border-indigo-400/30 px-3 py-1 text-xs font-bold text-indigo-200 shrink-0">
                  {Math.round(calculation.pct1)}% / {Math.round(calculation.pct2)}%
                </span>
              </div>

              {/* Destaque de quem transfere */}
              <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 p-4 space-y-1 shadow-md">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-100">
                  <ArrowRightLeft className="h-4 w-4" />
                  Acerto para equilibrar o mês
                </div>
                {calculation.settled ? (
                  <p className="text-base sm:text-lg font-extrabold text-white">
                    Tudo quitado! Ninguém deve nada este mês.
                  </p>
                ) : (
                  <p className="text-lg sm:text-xl font-extrabold text-white">
                    {calculation.fromName} transfere{" "}
                    <span className="underline decoration-indigo-200">
                      {formatBrl(calculation.transferAmount)}
                    </span>{" "}
                    para {calculation.toName}
                  </p>
                )}
              </div>

              {/* Resumo individual de cada pessoa */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-slate-800/80 border border-slate-700/70 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white truncate">
                      {displayName1}
                    </span>
                    <span className="text-indigo-300 font-bold">
                      {Math.round(calculation.pct1)}%
                    </span>
                  </div>
                  <div className="text-slate-300">
                    Cota justa:{" "}
                    <strong className="text-white">
                      {formatBrl(calculation.share1)}
                    </strong>
                  </div>
                  <div className="text-slate-400">
                    Já pagou:{" "}
                    <strong className="text-slate-200">
                      {formatBrl(calculation.paid1)}
                    </strong>
                  </div>
                  {splitMode === "PROPORTIONAL" &&
                    calculation.incomeRatio1 !== null && (
                      <div className="text-[11px] text-emerald-300 pt-1 border-t border-slate-700/70">
                        {calculation.incomeRatio1.toFixed(1)}% da renda
                      </div>
                    )}
                </div>

                <div className="rounded-xl bg-slate-800/80 border border-slate-700/70 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white truncate">
                      {displayName2}
                    </span>
                    <span className="text-pink-300 font-bold">
                      {Math.round(calculation.pct2)}%
                    </span>
                  </div>
                  <div className="text-slate-300">
                    Cota justa:{" "}
                    <strong className="text-white">
                      {formatBrl(calculation.share2)}
                    </strong>
                  </div>
                  <div className="text-slate-400">
                    Já pagou:{" "}
                    <strong className="text-slate-200">
                      {formatBrl(calculation.paid2)}
                    </strong>
                  </div>
                  {splitMode === "PROPORTIONAL" &&
                    calculation.incomeRatio2 !== null && (
                      <div className="text-[11px] text-emerald-300 pt-1 border-t border-slate-700/70">
                        {calculation.incomeRatio2.toFixed(1)}% da renda
                      </div>
                    )}
                </div>
              </div>

              {/* Compartilhar resultado */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <Button
                  type="button"
                  onClick={handleShareWhatsApp}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl min-h-10 h-auto py-2 px-3 text-xs"
                >
                  <MessageCircle className="h-4 w-4 mr-1.5 shrink-0" />
                  Enviar no WhatsApp
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCopySummary}
                  className="bg-slate-800 border-slate-700 text-slate-100 hover:bg-slate-700 hover:text-white font-semibold rounded-xl min-h-10 h-auto py-2 px-3 text-xs"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 mr-1.5 text-emerald-400" />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-1.5" />
                      Copiar resumo
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Card de Conversão para o Trial de 14 dias */}
            <div className="bg-white rounded-2xl border-2 border-indigo-600/80 p-6 shadow-md space-y-4">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                <Sparkles className="h-3.5 w-3.5" />
                Automatize todo mês sem planilha
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                Quer que esse acerto fique pronto sozinho no fim de todo mês?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                No <strong>FinTogether</strong>, cada um lança pelo celular em
                5s (ou importa o extrato OFX) e a tela dedicada de{" "}
                <strong>Acerto do Casal</strong> calcula a divisão 50/50 ou
                proporcional, libera <strong>Copiar Pix em 1 clique</strong>{" "}
                (chave opcional) e permite marcar o mês como acertado — com 14
                dias grátis ativados automaticamente ao criar sua conta.
              </p>
              <Button
                asChild
                className="w-full min-h-12 h-auto py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-sm"
              >
                <a
                  href={trialUrl}
                  onClick={() =>
                    trackEvent("cta_click", {
                      location: "calculator_result_cta",
                      page: CALCULATOR_SLUG,
                      plan: "FAMILY",
                      billing: "YEARLY",
                      action: "trial_14d",
                    })
                  }
                >
                  Salvar e Testar 14 Dias Grátis (Sem Cartão)
                  <ArrowRight className="ml-1.5 h-4 w-4 shrink-0" />
                </a>
              </Button>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <Lock className="h-3 w-3 text-indigo-600" />
                  Sem senha bancária
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3 text-emerald-600" />
                  Sem cobrança automática
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Conteúdo Educativo / SEO */}
        <section className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <article className="bg-white rounded-2xl border border-slate-200 p-7 space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              Quando escolher a divisão proporcional à renda?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Quando existe diferença relevante entre os salários do casal,
              dividir 50/50 pode deixar quem ganha menos sempre no aperto
              enquanto quem ganha mais acumula sobra. Na divisão proporcional,
              ambos destinam o mesmo percentual da renda às despesas da casa —
              preservando equilíbrio e autonomia financeira para os dois.
            </p>
          </article>

          <article className="bg-white rounded-2xl border border-slate-200 p-7 space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
              Por que não basta fazer a conta só uma vez?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              No dia a dia surgem mercado, farmácia, compras parceladas no
              cartão e contas que variam todo mês. Em vez de guardar notinhas no
              WhatsApp para somar no domingo, usar um espaço compartilhado com
              logins separados mantém o saldo sempre atualizado em tempo real.
            </p>
          </article>
        </section>

        {/* FAQs da Calculadora */}
        <section className="max-w-4xl mx-auto space-y-4">
          <h2 className="text-2xl font-extrabold text-slate-900 text-center">
            Dúvidas sobre divisão de despesas do casal
          </h2>
          <div className="space-y-3">
            {CALCULATOR_FAQS.map((faq) => (
              <div
                key={faq.q}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2"
              >
                <h3 className="font-bold text-slate-900">{faq.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Links úteis */}
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200 text-sm">
          <a
            href="/acerto-de-contas-casal"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/acerto-de-contas-casal");
            }}
            className="font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Ler guia completo: Acerto de Contas do Casal →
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
    </div>
  );
}
