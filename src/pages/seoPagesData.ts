export type SeoPageSlug =
  | "/controle-financeiro-casal"
  | "/conta-conjunta-online"
  | "/planilha-financeira-casal"
  | "/acerto-de-contas-casal"
  | "/cartao-de-credito-compartilhado"
  | "/importar-ofx-controle-financeiro";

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
  shortLabel: string;
  relatedSlugs: SeoPageSlug[];
}

export const SEO_PAGES: Record<SeoPageSlug, SeoPageContent> = {
  "/controle-financeiro-casal": {
    slug: "/controle-financeiro-casal",
    badge: "Guia Prático • Finanças a Dois",
    shortLabel: "Controle Financeiro para Casal",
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
        a: "Vocês podem testar o plano Casal & Família grátis por 14 dias sem cartão de crédito e sem cobrança automática. Depois do teste, uma única assinatura (R$ 29,90/mês ou R$ 24,16/mês no anual) cobre até 5 pessoas — ou vocês podem continuar grátis no Starter individual.",
      },
    ],
    ctaTitle: "Comece o controle financeiro do seu casal hoje",
    ctaSubtitle:
      "Teste o Modo Casal & Família grátis por 14 dias sem cartão — sem cobrança automática e com garantia de 7 dias após assinar.",
    ctaPlan: "FAMILY",
    relatedSlug: "/conta-conjunta-online",
    relatedLabel: "Ver também: Conta Conjunta Online sem compartilhar senha",
    relatedSlugs: [
      "/conta-conjunta-online",
      "/planilha-financeira-casal",
      "/acerto-de-contas-casal",
    ],
  },
  "/conta-conjunta-online": {
    slug: "/conta-conjunta-online",
    badge: "Organização Compartilhada • Sem Senha Bancária",
    shortLabel: "Conta Conjunta Online",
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
      "Teste o Modo Casal & Família grátis por 14 dias sem cartão e sem cobrança automática.",
    ctaPlan: "FAMILY",
    relatedSlug: "/controle-financeiro-casal",
    relatedLabel: "Ver também: Guia de Controle Financeiro para Casal",
    relatedSlugs: [
      "/controle-financeiro-casal",
      "/cartao-de-credito-compartilhado",
      "/importar-ofx-controle-financeiro",
    ],
  },
  "/planilha-financeira-casal": {
    slug: "/planilha-financeira-casal",
    badge: "Alternativa à Planilha • Tempo Real",
    shortLabel: "Alternativa à Planilha de Casal",
    title: "Planilha Financeira de Casal: Quando Vale Trocar por um App Compartilhado",
    metaTitle:
      "Planilha Financeira de Casal vs App Compartilhado — FinTogether",
    metaDescription:
      "Procurando planilha financeira para casal? Veja como substituir fórmulas quebradas por um app em tempo real com divisão 50/50, faturas de cartão e logins individuais.",
    subtitle:
      "A maioria dos casais começa em uma planilha do Excel ou Google Sheets — e abandona depois de 3 semanas por falta de tempo. O FinTogether mantém a clareza da planilha, mas atualiza tudo em tempo real direto pelo celular.",
    highlights: [
      "Sem fórmulas quebradas nem versões duplicadas no WhatsApp",
      "Lançamento rápido em segundos + importação de extrato OFX",
      "Acerto de Contas automático (50/50 ou proporcional à renda)",
      "Metas conjuntas, orçamentos por categoria e alertas de cartão",
    ],
    sections: [
      {
        title: "Os 3 problemas clássicos da planilha de gastos do casal",
        body: "Primeiro: apenas uma pessoa costuma manter a planilha, virando 'auditora' dos gastos da casa. Segundo: cartões parcelados e faturas futuras exigem manutenção manual todo mês. Terceiro: no celular, preencher células pequenas faz o casal desistir na segunda semana.",
      },
      {
        title: "Como migrar da planilha em menos de 10 minutos",
        body: "No FinTogether, você cadastra suas contas e cartões principais, importa o arquivo OFX do último mês para puxar lançamentos sem digitar um por um e convida seu parceiro(a) por e-mail. A partir daí, cada compra entra direto no Workspace compartilhado com autor identificado.",
      },
      {
        title: "Visibilidade mensal sem precisar fechar fórmulas no domingo",
        body: "Orçamentos, saldo projetado, compras parceladas e Quanto Posso Gastar Hoje (Safe-to-Spend) atualizam sozinhos a cada lançamento — sem precisar revisar PROCV, tabelas dinâmicas ou somas que quebraram.",
      },
    ],
    faqs: [
      {
        q: "Ainda consigo exportar meus dados para Excel ou PDF se quiser?",
        a: "Sim! Você pode exportar relatórios quando precisar para conferência pessoal ou planejamento anual.",
      },
      {
        q: "Preciso começar pagando para testar?",
        a: "Não. Você pode testar o plano Casal & Família grátis por 14 dias sem cadastrar cartão e sem cobrança automática. Se não assinar depois, a conta volta ao plano Starter gratuito sem apagar nenhum dado.",
      },
      {
        q: "Dá para separar despesas pessoais das despesas da casa?",
        a: "Sim. Cada pessoa pode manter seu Workspace individual e usar o Workspace compartilhado apenas para os gastos e metas em comum.",
      },
    ],
    ctaTitle: "Troque a planilha atrasada por clareza em tempo real",
    ctaSubtitle:
      "Teste o Modo Casal & Família grátis por 14 dias sem cartão e sem cobrança automática.",
    ctaPlan: "FAMILY",
    relatedSlug: "/acerto-de-contas-casal",
    relatedLabel: "Ver também: Acerto de Contas do Casal (50/50 ou proporcional)",
    relatedSlugs: [
      "/acerto-de-contas-casal",
      "/controle-financeiro-casal",
      "/importar-ofx-controle-financeiro",
    ],
  },
  "/acerto-de-contas-casal": {
    slug: "/acerto-de-contas-casal",
    badge: "Divisão Justa • 50/50 ou Proporcional",
    shortLabel: "Acerto de Contas do Casal",
    title: "Acerto de Contas do Casal: Como Dividir Despesas 50/50 ou Proporcional",
    metaTitle:
      "Acerto de Contas do Casal 50/50 ou Proporcional — FinTogether",
    metaDescription:
      "Calcule automaticamente quem pagou mais no mês e quanto transferir no acerto de contas do casal — em divisão igual (50/50) ou proporcional à renda.",
    subtitle:
      "Chega de somar notinhas no fim do mês para descobrir quem deve para quem. No FinTogether, cada gasto compartilhado registra quem pagou e o sistema calcula o saldo final automaticamente.",
    highlights: [
      "Escolha entre divisão igual (50/50) ou proporcional ao salário de cada um",
      "Identificação automática de quem pagou cada conta (Eu / Parceiro / Nosso)",
      "Tela dedicada de Acerto com Copiar Pix em 1 clique e confirmação de mês acertado",
      "Convite por WhatsApp ou link direto que funciona mesmo antes do parceiro criar conta",
    ],
    sections: [
      {
        title: "Divisão 50/50 vs. divisão proporcional à renda",
        body: "Quando o casal tem rendas parecidas, dividir 50/50 costuma ser simples e transparente. Quando há diferença salarial relevante, a divisão proporcional (ex.: 60/40) mantém a mesma porcentagem de esforço financeiro para ambos e evita aperto para quem ganha menos.",
      },
      {
        title: "Como funciona a tela dedicada de Acerto do Casal no FinTogether",
        body: "Dentro do Workspace compartilhado, basta lançar aluguel, mercado, energia e lazer pelo celular em 5 segundos ou via OFX. A tela de Acerto do Casal lista todos os gastos compartilhados do mês, calcula o valor exato a transferir, permite copiar a chave Pix do parceiro em 1 clique (opcional e oculta por padrão) e marcar o mês como acertado.",
      },
      {
        title: "Transparência sem abrir mão da autonomia",
        body: "Despesas individuais continuam fora da divisão no Workspace pessoal de cada um. Assim, ninguém precisa justificar compras pessoais e as contas da casa ficam sempre justas e equilibradas.",
      },
    ],
    faqs: [
      {
        q: "Posso trocar entre 50/50 e proporcional quando minha renda mudar?",
        a: "Sim. Você ajusta os percentuais no Workspace compartilhado a qualquer momento conforme a realidade do casal.",
      },
      {
        q: "Funciona mesmo se cada um usar um banco e cartão diferentes?",
        a: "Sim! O acerto considera o que foi pago no mês independente do banco ou cartão utilizado por cada pessoa.",
      },
      {
        q: "Serve para quem divide apartamento com amigos ou família?",
        a: "Sim. O plano Casal & Família cobre até 5 membros no mesmo Workspace com logins individuais.",
      },
    ],
    ctaTitle: "Automatize o acerto de contas do mês",
    ctaSubtitle:
      "Teste o Modo Casal & Família grátis por 14 dias sem cartão — sem cobrança automática.",
    ctaPlan: "FAMILY",
    relatedSlug: "/controle-financeiro-casal",
    relatedLabel: "Ver também: Guia completo de Controle Financeiro para Casal",
    relatedSlugs: [
      "/controle-financeiro-casal",
      "/planilha-financeira-casal",
      "/cartao-de-credito-compartilhado",
    ],
  },
  "/cartao-de-credito-compartilhado": {
    slug: "/cartao-de-credito-compartilhado",
    badge: "Cartões & Parcelas • Sem Surpresas",
    shortLabel: "Cartão de Crédito Compartilhado",
    title: "Cartão de Crédito Compartilhado: Controle Faturas e Parcelas do Casal",
    metaTitle:
      "Controle de Cartão de Crédito Compartilhado para Casais — FinTogether",
    metaDescription:
      "Acompanhe faturas, limites e compras parceladas de vários cartões em casal. Separe gastos pessoais e da casa antes do fechamento da fatura.",
    subtitle:
      "A fatura fecha e ninguém lembra o que foi compra da casa e o que foi gasto individual? Com o FinTogether, vocês acompanham todos os cartões, limites e parcelas em um só lugar — sem compartilhar senha do banco.",
    highlights: [
      "Visão consolidada de faturas abertas, fechamento e vencimento",
      "Acompanhamento de compras parceladas nos próximos meses",
      "Separação clara por autor para o Acerto de Contas do Casal",
      "Quanto Posso Gastar Hoje já considera o impacto no orçamento",
    ],
    sections: [
      {
        title: "Por que o cartão é a maior fonte de surpresa no orçamento do casal",
        body: "Compras parceladas em 6x ou 10x somem da memória no mês seguinte, mas continuam comprometendo a renda futura. Quando cada pessoa usa um banco diferente, fica difícil enxergar o total comprometido antes da fatura fechar.",
      },
      {
        title: "Mais de um cartão, uma única visão do casal",
        body: "Cadastre cartões Nubank, Itaú, Inter, C6, BTG ou qualquer outro emissor. Cada lançamento mostra categoria, data de pagamento e quem realizou a compra — separando rapidamente o que entra na conta da casa.",
      },
      {
        title: "Planeje o fechamento da fatura sem sustos",
        body: "Use os orçamentos por categoria e o indicador Quanto Posso Gastar Hoje para saber se o limite do mês está sob controle antes de parcelar a próxima compra.",
      },
    ],
    faqs: [
      {
        q: "Preciso conectar meu banco ou informar senha do cartão?",
        a: "Não. O FinTogether nunca solicita senha bancária nem número completo do cartão — você lança manualmente em segundos ou importa via arquivo OFX.",
      },
      {
        q: "Consigo acompanhar compras parceladas futuras?",
        a: "Sim. O painel de cartões e lançamentos exibe parcelas e ajuda a prever o comprometimento da renda nos próximos meses.",
      },
      {
        q: "Um cartão pessoal pode ficar fora da visão do casal?",
        a: "Sim. Mantenha cartões individuais no seu Workspace pessoal e compartilhe apenas o que for despesa da casa.",
      },
    ],
    ctaTitle: "Assuma o controle das faturas e parcelas a dois",
    ctaSubtitle:
      "Teste o Modo Casal & Família grátis por 14 dias sem cartão e sem cobrança automática.",
    ctaPlan: "FAMILY",
    relatedSlug: "/conta-conjunta-online",
    relatedLabel: "Ver também: Conta Conjunta Online sem abrir outro banco",
    relatedSlugs: [
      "/conta-conjunta-online",
      "/acerto-de-contas-casal",
      "/importar-ofx-controle-financeiro",
    ],
  },
  "/importar-ofx-controle-financeiro": {
    slug: "/importar-ofx-controle-financeiro",
    badge: "Privacidade Total • Importação OFX",
    shortLabel: "Importar OFX sem Senha Bancária",
    title: "Importar Extrato OFX: Controle Financeiro sem Compartilhar Senha do Banco",
    metaTitle:
      "Importar OFX para Controle Financeiro sem Senha do Banco — FinTogether",
    metaDescription:
      "Organize contas e cartões importando arquivos OFX em segundos, com deduplicação automática e sem informar credenciais bancárias. Ideal para quem preza por privacidade.",
    subtitle:
      "Não quer conectar sua conta bancária em apps de terceiros? A importação de extrato OFX permite atualizar semanas de lançamentos em 1 clique, com segurança total e sem duplicar registros.",
    highlights: [
      "Zero senha bancária e zero credenciais de Open Finance obrigatórias",
      "Deduplicação automática (FITID): reimporte o mês sem duplicar lançamentos",
      "Compatível com extratos OFX dos principais bancos brasileiros",
      "Ideal para organizar gastos pessoais e do casal rapidamente",
    ],
    sections: [
      {
        title: "O que é o arquivo OFX e por que ele é mais seguro?",
        body: "OFX (Open Financial Exchange) é o formato padrão de extrato oferecido pelo internet banking dos principais bancos do Brasil. Você baixa o arquivo direto do seu banco e importa no FinTogether — sem nunca entregar login, senha ou token.",
      },
      {
        title: "Sem lançamentos duplicados ao reimportar",
        body: "O FinTogether verifica o identificador único de cada transação (FITID) dentro da conta. Se você importar um período que se sobrepõe ao anterior, lançamentos já registrados são ignorados automaticamente.",
      },
      {
        title: "Atualize o mês inteiro em 1 minuto",
        body: "Em vez de digitar 60 linhas de extrato no domingo, suba o arquivo OFX, revise as categorias e pronto: o saldo, os orçamentos, o Score de Saúde Financeira e o Acerto de Contas do casal são atualizados na hora.",
      },
    ],
    faqs: [
      {
        q: "Quais bancos exportam extrato no formato OFX?",
        a: "Praticamente todos os grandes bancos e bancos digitais no Brasil oferecem exportação OFX pelo site ou app (Itaú, Bradesco, Banco do Brasil, Santander, Inter, BTG, Nubank PJ/PF conforme conta, entre outros).",
      },
      {
        q: "Se eu importar o mesmo arquivo duas vezes, vai duplicar meus gastos?",
        a: "Não. O sistema faz deduplicação automática por identificador único (FITID) dentro da conta selecionada.",
      },
      {
        q: "Posso combinar importação OFX com lançamentos manuais no dia a dia?",
        a: "Sim! Você pode registrar gastos rápidos pelo celular e usar o OFX no fim da semana ou do mês para conferir tudo.",
      },
    ],
    ctaTitle: "Organize seus extratos com privacidade total",
    ctaSubtitle:
      "Teste a importação OFX e o Modo Casal grátis por 14 dias sem cartão e sem cobrança automática.",
    ctaPlan: "FAMILY",
    relatedSlug: "/conta-conjunta-online",
    relatedLabel: "Ver também: Conta Conjunta Online sem compartilhar senha",
    relatedSlugs: [
      "/conta-conjunta-online",
      "/planilha-financeira-casal",
      "/cartao-de-credito-compartilhado",
    ],
  },
};

export function isSeoPageSlug(pathname: string): pathname is SeoPageSlug {
  return pathname in SEO_PAGES;
}
