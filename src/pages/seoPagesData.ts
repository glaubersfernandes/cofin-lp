export type SeoPageSlug =
  | "/controle-financeiro-casal"
  | "/conta-conjunta-online";

export interface SeoSection {
  title: string;
  body: string;
}

export interface SeoFaq {
  q: string;
  a: string;
}

export interface SeoPageContent {
  slug: SeoPageSlug;
  badge: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  subtitle: string;
  highlights: string[];
  sections: SeoSection[];
  faqs: SeoFaq[];
  ctaTitle: string;
  ctaSubtitle: string;
  ctaPlan: "FAMILY" | "STARTER";
  relatedSlug: SeoPageSlug;
  relatedLabel: string;
}

export const SEO_PAGES: Record<SeoPageSlug, SeoPageContent> = {
  "/controle-financeiro-casal": {
    slug: "/controle-financeiro-casal",
    badge: "Guia Prático • Finanças a Dois",
    title: "Controle Financeiro para Casal sem Planilhas e sem Brigas",
    metaTitle:
      "Controle Financeiro para Casal | App Meu, Seu e Nosso — FinTogether",
    metaDescription:
      "Organize o controle financeiro do casal em tempo real sem planilhas quebradas. Visão Meu, Seu e Nosso, faturas de cartão, metas conjuntas e logins individuais.",
    subtitle:
      "Abandone planilhas que ninguém atualiza e prints no WhatsApp. Com o FinTogether, cada pessoa tem seu login individual e o casal acompanha gastos da casa, cartões e metas em tempo real.",
    highlights: [
      "Acerto de Contas do Casal automático (divisão 50/50 ou proporcional)",
      "Quanto Posso Gastar Hoje (Safe-to-Spend) com limite diário seguro",
      "Score de Saúde Financeira (0–100) + dicas inteligentes no Dashboard",
      "Visão 'Meu, Seu e Nosso' e 1 assinatura para até 5 membros — sem senha bancária",
    ],
    sections: [
      {
        title: "Por que planilhas falham no controle financeiro do casal?",
        body: "Na prática, planilhas dependem de uma única pessoa lembrar de lançar tudo no fim de semana. Quando o outro compra algo no cartão ou parcela uma despesa da casa, o controle fica desatualizado e surgem cobranças desnecessárias. Um app compartilhado resolve isso na hora do gasto, direto pelo celular.",
      },
      {
        title: "Visão 'Meu, Seu e Nosso' + Acerto de Contas 50/50 ou Proporcional",
        body: "No FinTogether, vocês criam um Workspace do Casal e mantêm seus Workspaces Pessoais separados. Dentro do espaço compartilhado, cada lançamento registra automaticamente quem pagou (ex.: Lucas ou Marina), e o painel de Acerto de Contas calcula automaticamente quanto transferir no mês — em divisão igual (50/50) ou proporcional à renda de cada um.",
      },
      {
        title: "Quanto posso gastar hoje e Score de Saúde Financeira (0–100)",
        body: "Além de faturas de cartão, compras parceladas e metas conjuntas, o Dashboard mostra o saldo livre do mês com o limite diário seguro (Safe-to-Spend) antes de sair para gastar, além de um Score de Saúde Financeira de 0 a 100 com dicas inteligentes sobre poupança, cartão e orçamentos.",
      },
    ],
    faqs: [
      {
        q: "Precisamos juntar 100% do nosso dinheiro para usar o FinTogether?",
        a: "Não! Vocês podem manter contas pessoais totalmente separadas em Workspaces individuais e compartilhar apenas as contas e metas da casa no Workspace do Casal.",
      },
      {
        q: "Funciona no celular (iPhone e Android)?",
        a: "Sim. O FinTogether é um Web App PWA instalável na tela inicial do iPhone (Safari) e Android (Chrome), funcionando como aplicativo sem ocupar memória.",
      },
      {
        q: "Quanto custa para o casal inteiro?",
        a: "Vocês podem começar grátis no plano Starter e, quando quiserem compartilhar o espaço do casal, uma única assinatura do plano Casal & Família (R$ 29,90/mês ou R$ 24,16/mês no anual) cobre até 5 pessoas.",
      },
    ],
    ctaTitle: "Comece o controle financeiro do seu casal hoje",
    ctaSubtitle:
      "Crie sua conta grátis em menos de 1 minuto e convide seu parceiro(a) por e-mail.",
    ctaPlan: "FAMILY",
    relatedSlug: "/conta-conjunta-online",
    relatedLabel: "Ver também: Conta Conjunta Online sem compartilhar senha",
  },
  "/conta-conjunta-online": {
    slug: "/conta-conjunta-online",
    badge: "Organização Compartilhada • Sem Senha Bancária",
    title:
      "Conta Conjunta Online: Organize as Finanças a Dois sem Abrir Outro Banco",
    metaTitle:
      "Conta Conjunta Online sem Compartilhar Senha do Banco — FinTogether",
    metaDescription:
      "Quer uma conta conjunta online para dividir despesas em casal? Organize contas, cartões e metas em um Workspace compartilhado sem precisar abrir conta conjunta no banco.",
    subtitle:
      "Muitos casais buscam uma conta conjunta online apenas para ter visibilidade dos gastos da casa — sem perder benefícios dos seus bancos atuais nem compartilhar senhas. O FinTogether entrega essa visão unificada em tempo real.",
    highlights: [
      "Cada pessoa mantém seus bancos e cartões atuais (Nubank, Itaú, Inter, BTG etc.)",
      "Acerto de Contas do Casal automático (50/50 ou proporcional) sem planilhas",
      "Quanto Posso Gastar Hoje (Safe-to-Spend) e Score de Saúde Financeira (0–100)",
      "Importação OFX em 1 clique + permissões por membro (Admin, Editor, Visualizador)",
    ],
    sections: [
      {
        title: "Conta conjunta bancária vs. Workspace financeiro compartilhado",
        body: "Abrir uma conta conjunta em banco tradicional costuma exigir burocracia, limita o uso de cartões de crédito diferentes e mistura gastos pessoais com despesas da casa. Com um Workspace compartilhado no FinTogether, vocês unificam a gestão de todas as contas e cartões em um único painel, mantendo a autonomia bancária de cada um.",
      },
      {
        title: "Segurança real: nunca pedimos a senha do seu banco",
        body: "Diferente de apps que pedem credenciais bancárias, o FinTogether funciona com lançamento rápido no celular ou importação oficial de extrato OFX com deduplicação automática. Seus dados são protegidos com criptografia e conformidade LGPD.",
      },
      {
        title:
          "Ideal para dividir aluguel, mercado, viagens e equilibrar as contas do mês",
        body: "Registre receitas e despesas compartilhadas, veja automaticamente quem pagou mais e quanto transferir no Acerto de Contas (50/50 ou proporcional), confira seu limite diário seguro (Quanto Posso Gastar Hoje) e acompanhe o Score de Saúde Financeira com dicas personalizadas no Dashboard.",
      },
    ],
    faqs: [
      {
        q: "O FinTogether é um banco ou instituição financeira?",
        a: "Não. O FinTogether é uma plataforma de gestão financeira compartilhada (SaaS). Seu dinheiro continua seguro nos seus bancos atuais — nós organizamos a visão conjunta do casal em tempo real.",
      },
      {
        q: "Consigo acompanhar mais de um banco e cartão na mesma visão?",
        a: "Sim! Você pode cadastrar contas correntes, carteiras, cartões de crédito e investimentos de qualquer banco e ver o patrimônio consolidado em tempo real.",
      },
      {
        q: "Posso convidar meu parceiro(a) para ver e lançar juntos?",
        a: "Sim. No plano Casal & Família você envia um convite por e-mail e escolhe a permissão (Admin, Editor ou Visualizador), com logins totalmente independentes.",
      },
    ],
    ctaTitle: "Tenha a clareza de uma conta conjunta sem burocracia",
    ctaSubtitle:
      "Comece grátis agora e veja como é simples organizar as contas da casa a dois.",
    ctaPlan: "FAMILY",
    relatedSlug: "/controle-financeiro-casal",
    relatedLabel: "Ver também: Guia de Controle Financeiro para Casal",
  },
};

export function isSeoPageSlug(pathname: string): pathname is SeoPageSlug {
  return pathname in SEO_PAGES;
}
