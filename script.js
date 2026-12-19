// =========================================================
// Esqueleto do script. A parte de cálculo e filtros é com você.
// =========================================================

// 1) Dados.
// Os pesos ficam no curso. Cada modalidade (ampla, cotas...) tem seus próprios
// cortes: por ano, e dentro do ano a chamada regular + 2 remanejamentos.
// Use null quando não houver o dado.
const ANOS = [2024, 2025, 2026];
const ETAPAS = [
  { id: "regular", nome: "Chamada regular" },
  { id: "rem1", nome: "1º remanejamento" },
  { id: "rem2", nome: "2º remanejamento" },
];

// Os 4 níveis de modalidade. O "tipo" identifica a modalidade nos dados e nos botões de cada card.
const MODALIDADES = [
  { tipo: "ac", nome: "AC (ampla concorrência)" },
  { tipo: "ep", nome: "Escola pública" },
  { tipo: "ep-br", nome: "Escola pública + baixa renda" },
  { tipo: "ep-br-ppi", nome: "Escola pública + baixa renda + PPI" },
];

// Fonte: tabelas oficiais do SISU 2024, 2025 e 2026 (apenas a primeira chamada regular).
// rem1 e rem2 ficam null: essas tabelas não trazem remanejamentos.
// Modalidades: ac = AC | ep = LI_EP | ep-br = LB_EP | ep-br-ppi = LB_PPI (na UFPE, LB_PP).
const cursos = [
  {
    universidade: "Universidade Federal de Pernambuco - UFPE",
    curso: "Medicina",
    cidade: "Recife, PE",
    campus: "Campus Universitário Cidade do Recife",
    pesos: { linguagens: 2, humanas: 1, natureza: 3, matematica: 2, redacao: 2 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 828.31, rem1: null, rem2: null },
          2025: { regular: 797.14, rem1: null, rem2: null },
          2026: { regular: 809.13, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 799.58, rem1: null, rem2: null },
          2025: { regular: 789.68, rem1: null, rem2: null },
          2026: { regular: 797.29, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 780.74, rem1: null, rem2: null },
          2025: { regular: 773.23, rem1: null, rem2: null },
          2026: { regular: 778.96, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        obs: "A UFPE separa pretos e pardos (corte usado aqui) de indígenas, que têm corte à parte.",
        cortes: {
          2024: { regular: 739.64, rem1: null, rem2: null },
          2025: { regular: 732.25, rem1: null, rem2: null },
          2026: { regular: 737.26, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal de Pernambuco - UFPE",
    curso: "Medicina (Caruaru)",
    cidade: "Caruaru, PE",
    campus: "Campus do Agreste Caruaru",
    pesos: { linguagens: 1.5, humanas: 2, natureza: 2.5, matematica: 1.5, redacao: 2.5 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 862.3, rem1: null, rem2: null },
          2025: { regular: 797.42, rem1: null, rem2: null },
          2026: { regular: 804, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 795.79, rem1: null, rem2: null },
          2025: { regular: 789.32, rem1: null, rem2: null },
          2026: { regular: 791.12, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 780.97, rem1: null, rem2: null },
          2025: { regular: 787.58, rem1: null, rem2: null },
          2026: { regular: 785.63, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        obs: "A UFPE separa pretos e pardos (corte usado aqui) de indígenas, que têm corte à parte.",
        cortes: {
          2024: { regular: 745.94, rem1: null, rem2: null },
          2025: { regular: 739.78, rem1: null, rem2: null },
          2026: { regular: 743.02, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal de Pernambuco - UFPE",
    curso: "Biomedicina",
    cidade: "Recife, PE",
    campus: "Campus Universitário Cidade do Recife",
    pesos: { linguagens: 1, humanas: 1, natureza: 3.5, matematica: 2, redacao: 2.5 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 732.65, rem1: null, rem2: null },
          2025: { regular: 731.17, rem1: null, rem2: null },
          2026: { regular: 744.66, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 718.58, rem1: null, rem2: null },
          2025: { regular: 722.76, rem1: null, rem2: null },
          2026: { regular: 726.48, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 705.42, rem1: null, rem2: null },
          2025: { regular: 707.61, rem1: null, rem2: null },
          2026: { regular: 711.53, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        obs: "A UFPE separa pretos e pardos (corte usado aqui) de indígenas, que têm corte à parte.",
        cortes: {
          2024: { regular: 664.67, rem1: null, rem2: null },
          2025: { regular: 656.76, rem1: null, rem2: null },
          2026: { regular: 660.07, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal de Pernambuco - UFPE",
    curso: "História (Bacharelado, Vespertino)",
    cidade: "Recife, PE",
    campus: "Campus Universitário Cidade do Recife",
    pesos: { linguagens: 2, humanas: 3, natureza: 1, matematica: 1, redacao: 3 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 699.72, rem1: null, rem2: null },
          2025: { regular: 681.39, rem1: null, rem2: null },
          2026: { regular: 694.95, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 696.2, rem1: null, rem2: null },
          2025: { regular: 674.46, rem1: null, rem2: null },
          2026: { regular: 691.54, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 684.4, rem1: null, rem2: null },
          2025: { regular: 667.78, rem1: null, rem2: null },
          2026: { regular: 678.31, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        obs: "A UFPE separa pretos e pardos (corte usado aqui) de indígenas, que têm corte à parte.",
        cortes: {
          2024: { regular: 627.96, rem1: null, rem2: null },
          2025: { regular: 583.74, rem1: null, rem2: null },
          2026: { regular: 619.28, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal de Pernambuco - UFPE",
    curso: "História (Licenciatura, Noturno)",
    cidade: "Recife, PE",
    campus: "Campus Universitário Cidade do Recife",
    pesos: { linguagens: 2, humanas: 3, natureza: 1, matematica: 1, redacao: 3 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 693.28, rem1: null, rem2: null },
          2025: { regular: 691.45, rem1: null, rem2: null },
          2026: { regular: 701.29, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 689.69, rem1: null, rem2: null },
          2025: { regular: 688.27, rem1: null, rem2: null },
          2026: { regular: 700.37, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 687.45, rem1: null, rem2: null },
          2025: { regular: 685.97, rem1: null, rem2: null },
          2026: { regular: 697.09, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        obs: "A UFPE separa pretos e pardos (corte usado aqui) de indígenas, que têm corte à parte.",
        cortes: {
          2024: { regular: 639.05, rem1: null, rem2: null },
          2025: { regular: 641.25, rem1: null, rem2: null },
          2026: { regular: 637.78, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal de Pernambuco - UFPE",
    curso: "História (Licenciatura, Vespertino)",
    cidade: "Recife, PE",
    campus: "Campus Universitário Cidade do Recife",
    pesos: { linguagens: 2, humanas: 3, natureza: 1, matematica: 1, redacao: 3 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 733.58, rem1: null, rem2: null },
          2025: { regular: 748.27, rem1: null, rem2: null },
          2026: { regular: 746.47, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 730.87, rem1: null, rem2: null },
          2025: { regular: 746.34, rem1: null, rem2: null },
          2026: { regular: 724.81, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 695.49, rem1: null, rem2: null },
          2025: { regular: 707.97, rem1: null, rem2: null },
          2026: { regular: 706.87, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        obs: "A UFPE separa pretos e pardos (corte usado aqui) de indígenas, que têm corte à parte.",
        cortes: {
          2024: { regular: 658.93, rem1: null, rem2: null },
          2025: { regular: 657.39, rem1: null, rem2: null },
          2026: { regular: 667.74, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal da Paraíba - UFPB",
    curso: "Direito (Matutino)",
    cidade: "João Pessoa, PB",
    campus: "Unidade sede",
    pesos: { linguagens: 1, humanas: 1, natureza: 1, matematica: 1, redacao: 1 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 806.39, rem1: null, rem2: null },
          2025: { regular: 733.84, rem1: null, rem2: null },
          2026: { regular: 747.28, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 720.62, rem1: null, rem2: null },
          2025: { regular: 722.36, rem1: null, rem2: null },
          2026: { regular: 731.62, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 700.26, rem1: null, rem2: null },
          2025: { regular: 707.9, rem1: null, rem2: null },
          2026: { regular: 711.44, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        cortes: {
          2024: { regular: 649.88, rem1: null, rem2: null },
          2025: { regular: 653.56, rem1: null, rem2: null },
          2026: { regular: 655.68, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal da Paraíba - UFPB",
    curso: "Direito (Noturno)",
    cidade: "João Pessoa, PB",
    campus: "Unidade sede",
    pesos: { linguagens: 1, humanas: 1, natureza: 1, matematica: 1, redacao: 1 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 782.12, rem1: null, rem2: null },
          2025: { regular: 727.64, rem1: null, rem2: null },
          2026: { regular: 741.38, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 712.62, rem1: null, rem2: null },
          2025: { regular: 719.32, rem1: null, rem2: null },
          2026: { regular: 732.2, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 696.38, rem1: null, rem2: null },
          2025: { regular: 698.86, rem1: null, rem2: null },
          2026: { regular: 713.54, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        cortes: {
          2024: { regular: 650.84, rem1: null, rem2: null },
          2025: { regular: 646.28, rem1: null, rem2: null },
          2026: { regular: 657.12, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal de Pernambuco - UFPE",
    curso: "Direito (Matutino)",
    cidade: "Recife, PE",
    campus: "Campus Universitário Cidade do Recife",
    pesos: { linguagens: 3, humanas: 2, natureza: 1, matematica: 1, redacao: 3 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 761.18, rem1: null, rem2: null },
          2025: { regular: 767.26, rem1: null, rem2: null },
          2026: { regular: 777.22, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 750.66, rem1: null, rem2: null },
          2025: { regular: 755.04, rem1: null, rem2: null },
          2026: { regular: 771.34, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 740.23, rem1: null, rem2: null },
          2025: { regular: 741.29, rem1: null, rem2: null },
          2026: { regular: 746.36, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        obs: "A UFPE separa pretos e pardos (corte usado aqui) de indígenas, que têm corte à parte.",
        cortes: {
          2024: { regular: 703.68, rem1: null, rem2: null },
          2025: { regular: 695.5, rem1: null, rem2: null },
          2026: { regular: 699.62, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal de Pernambuco - UFPE",
    curso: "Direito (Noturno)",
    cidade: "Recife, PE",
    campus: "Campus Universitário Cidade do Recife",
    pesos: { linguagens: 3, humanas: 2, natureza: 1, matematica: 1, redacao: 3 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 751.79, rem1: null, rem2: null },
          2025: { regular: 756.45, rem1: null, rem2: null },
          2026: { regular: 766.85, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 743.7, rem1: null, rem2: null },
          2025: { regular: 747.65, rem1: null, rem2: null },
          2026: { regular: 759.02, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 729.36, rem1: null, rem2: null },
          2025: { regular: 737.09, rem1: null, rem2: null },
          2026: { regular: 739.29, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        obs: "A UFPE separa pretos e pardos (corte usado aqui) de indígenas, que têm corte à parte.",
        cortes: {
          2024: { regular: 692.7, rem1: null, rem2: null },
          2025: { regular: 690.41, rem1: null, rem2: null },
          2026: { regular: 699.98, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal de Campina Grande - UFCG",
    curso: "Ciência da Computação",
    cidade: "Campina Grande, PB",
    campus: "POLO NA SEDE",
    pesos: { linguagens: 1, humanas: 1, natureza: 1, matematica: 1, redacao: 1 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 762.47, rem1: null, rem2: null },
          2025: { regular: 740.62, rem1: null, rem2: null },
          2026: { regular: 746.24, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 722.6, rem1: null, rem2: null },
          2025: { regular: 729.58, rem1: null, rem2: null },
          2026: { regular: 729.26, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 700.88, rem1: null, rem2: null },
          2025: { regular: 711.22, rem1: null, rem2: null },
          2026: { regular: 708.66, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        cortes: {
          2024: { regular: 635.54, rem1: null, rem2: null },
          2025: { regular: 635.94, rem1: null, rem2: null },
          2026: { regular: 647.56, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal de Pernambuco - UFPE",
    curso: "Ciência da Computação",
    cidade: "Recife, PE",
    campus: "Campus Universitário Cidade do Recife",
    pesos: { linguagens: 2, humanas: 1, natureza: 1, matematica: 4, redacao: 2 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 801.38, rem1: null, rem2: null },
          2025: { regular: 806.88, rem1: null, rem2: null },
          2026: { regular: 817.04, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 790.59, rem1: null, rem2: null },
          2025: { regular: 785.45, rem1: null, rem2: null },
          2026: { regular: 804.83, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 774.99, rem1: null, rem2: null },
          2025: { regular: 774.3, rem1: null, rem2: null },
          2026: { regular: 787.69, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        obs: "A UFPE separa pretos e pardos (corte usado aqui) de indígenas, que têm corte à parte.",
        cortes: {
          2024: { regular: 707.66, rem1: null, rem2: null },
          2025: { regular: 698.93, rem1: null, rem2: null },
          2026: { regular: 721.5, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal de Pernambuco - UFPE",
    curso: "Sistemas de Informação (SI)",
    cidade: "Recife, PE",
    campus: "Campus Universitário Cidade do Recife",
    pesos: { linguagens: 1, humanas: 1, natureza: 1, matematica: 4, redacao: 3 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 802.49, rem1: null, rem2: null },
          2025: { regular: 806.86, rem1: null, rem2: null },
          2026: { regular: 823.65, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 799.15, rem1: null, rem2: null },
          2025: { regular: 795.14, rem1: null, rem2: null },
          2026: { regular: 811.97, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 778.7, rem1: null, rem2: null },
          2025: { regular: 782.81, rem1: null, rem2: null },
          2026: { regular: 800.1, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        obs: "A UFPE separa pretos e pardos (corte usado aqui) de indígenas, que têm corte à parte.",
        cortes: {
          2024: { regular: 722.35, rem1: null, rem2: null },
          2025: { regular: 704.29, rem1: null, rem2: null },
          2026: { regular: 714.63, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal da Paraíba - UFPB",
    curso: "Psicologia",
    cidade: "João Pessoa, PB",
    campus: "Unidade sede",
    pesos: { linguagens: 1, humanas: 1, natureza: 1, matematica: 1, redacao: 1 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 773.1, rem1: null, rem2: null },
          2025: { regular: 714.44, rem1: null, rem2: null },
          2026: { regular: 728.78, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 716.38, rem1: null, rem2: null },
          2025: { regular: 703.74, rem1: null, rem2: null },
          2026: { regular: 717.38, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 691.98, rem1: null, rem2: null },
          2025: { regular: 688.26, rem1: null, rem2: null },
          2026: { regular: 698.48, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        cortes: {
          2024: { regular: 644.42, rem1: null, rem2: null },
          2025: { regular: 638.26, rem1: null, rem2: null },
          2026: { regular: 643.48, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal de Campina Grande - UFCG",
    curso: "Psicologia",
    cidade: "Campina Grande, PB",
    campus: "Unidade Campina Grande - Bodocongó",
    pesos: { linguagens: 1, humanas: 1, natureza: 1, matematica: 1, redacao: 1 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 718.86, rem1: null, rem2: null },
          2025: { regular: 697.46, rem1: null, rem2: null },
          2026: { regular: 704.04, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 704.04, rem1: null, rem2: null },
          2025: { regular: 693.56, rem1: null, rem2: null },
          2026: { regular: 697.36, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 680.36, rem1: null, rem2: null },
          2025: { regular: 686.96, rem1: null, rem2: null },
          2026: { regular: 686.9, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        cortes: {
          2024: { regular: 630.64, rem1: null, rem2: null },
          2025: { regular: 637.02, rem1: null, rem2: null },
          2026: { regular: 635.94, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal Rural de Pernambuco - UFRPE",
    curso: "Ciência da Computação",
    cidade: "Recife, PE",
    campus: "Recife",
    pesos: { linguagens: 3, humanas: 1.5, natureza: 1.5, matematica: 4, redacao: 2 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 739.2, rem1: null, rem2: null },
          2025: { regular: 740.43, rem1: null, rem2: null },
          2026: { regular: 751.4, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 734.77, rem1: null, rem2: null },
          2025: { regular: 738.46, rem1: null, rem2: null },
          2026: { regular: 736.8, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 720.06, rem1: null, rem2: null },
          2025: { regular: 730.72, rem1: null, rem2: null },
          2026: { regular: 726.2, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        cortes: {
          2024: { regular: 666.82, rem1: null, rem2: null },
          2025: { regular: 657.19, rem1: null, rem2: null },
          2026: { regular: 670.42, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal da Paraíba - UFPB",
    curso: "Enfermagem",
    cidade: "João Pessoa, PB",
    campus: "Unidade sede",
    pesos: { linguagens: 1, humanas: 1, natureza: 1, matematica: 1, redacao: 1 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 752.69, rem1: null, rem2: null },
          2025: { regular: 695.3, rem1: null, rem2: null },
          2026: { regular: 709.76, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 704.56, rem1: null, rem2: null },
          2025: { regular: 691.92, rem1: null, rem2: null },
          2026: { regular: 699.26, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 670.7, rem1: null, rem2: null },
          2025: { regular: 684.42, rem1: null, rem2: null },
          2026: { regular: 685.8, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        cortes: {
          2024: { regular: 644.14, rem1: null, rem2: null },
          2025: { regular: 632.16, rem1: null, rem2: null },
          2026: { regular: 644, rem1: null, rem2: null },
        },
      },
    ],
  },
  {
    universidade: "Universidade Federal de Campina Grande - UFCG",
    curso: "Enfermagem",
    cidade: "Campina Grande, PB",
    campus: "Unidade Campina Grande - Bodocongó",
    pesos: { linguagens: 1, humanas: 1, natureza: 1, matematica: 1, redacao: 1 },
    modalidades: [
      {
        tipo: "ac",
        nome: "AC (ampla concorrência)",
        cortes: {
          2024: { regular: 718.28, rem1: null, rem2: null },
          2025: { regular: 687.98, rem1: null, rem2: null },
          2026: { regular: 697.24, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep",
        nome: "Escola pública",
        cortes: {
          2024: { regular: 700.1, rem1: null, rem2: null },
          2025: { regular: 684.92, rem1: null, rem2: null },
          2026: { regular: 687.72, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br",
        nome: "Escola pública + baixa renda",
        cortes: {
          2024: { regular: 692.34, rem1: null, rem2: null },
          2025: { regular: 681.16, rem1: null, rem2: null },
          2026: { regular: 682.02, rem1: null, rem2: null },
        },
      },
      {
        tipo: "ep-br-ppi",
        nome: "Escola pública + baixa renda + PPI",
        cortes: {
          2024: { regular: 638.12, rem1: null, rem2: null },
          2025: { regular: 628.88, rem1: null, rem2: null },
          2026: { regular: 631.94, rem1: null, rem2: null },
        },
      },
    ],
  },
];

// Cada curso (universidade + curso + campus) vira UM card.
// As modalidades ficam dentro do card, num seletor.
const ofertas = (() => {
  const vistos = new Set();
  return cursos.filter((c) => {
    const chave = [c.universidade, c.curso, c.cidade, c.campus].join("|");
    if (vistos.has(chave)) {
      console.warn("Curso repetido ignorado:", chave);
      return false;
    }
    vistos.add(chave);
    return true;
  });
})();

// "Medicina (Caruaru)" e "Sistemas de Informação (SI)" contam como "Medicina"
// e "Sistemas de Informação" na hora de ver os cursos de cada perfil.
const nomeBase = (nome) => nome.replace(/\s*\([^)]*\)\s*/g, " ").trim();

// Corte usado na comparação, conforme #filtro-ano e #filtro-etapa
function corteDeReferencia(oferta, ano, etapa) {
  return oferta.cortes?.[ano]?.[etapa] ?? null;
}

// 2) Média ponderada = soma(nota × peso) / soma(pesos)
function calcularMedia(notas, pesos) {
  let soma = 0;
  let somaPesos = 0;

  for (const area in pesos) {
    soma += (notas[area] || 0) * pesos[area];
    somaPesos += pesos[area];
  }

  return soma / somaPesos;
}

// 3) Situação: defina a margem de "quase lá" como preferir
function classificar(media, corte) {
  if (corte == null) return "semdado";
  if (media >= corte) return "aprovado";
  if (media >= corte - 20) return "quase"; // exemplo: até 20 pontos abaixo
  return "abaixo";
}

// Tabela do histórico para colocar dentro de cada card
// (✓ / ✗ vêm do CSS; a célula .ref é o corte escolhido nos filtros)
function htmlHistorico(oferta, media, anoRef, etapaRef) {
  const f = (v) => (v == null ? "—" : v.toFixed(2).replace(".", ","));

  const linhas = [...ANOS].reverse().map((ano) => {
    const tds = ETAPAS.map((e) => {
      const v = oferta.cortes?.[ano]?.[e.id] ?? null;
      let cls = v == null ? "sem-dado" : media == null ? "" : media >= v ? "passa" : "nao";
      if (ano == anoRef && e.id === etapaRef) cls += " ref";
      return `<td class="${cls}">${f(v)}</td>`;
    }).join("");
    return `<tr><th scope="row">${ano}</th>${tds}</tr>`;
  }).join("");

  return `
    <div class="historico__rolagem">
      <table class="historico">
        <caption>Notas de corte por ano (✓ sua média alcança, ✗ não alcança)</caption>
        <thead><tr><th scope="col">Ano</th><th scope="col">Chamada regular</th><th scope="col">1º remanej.</th><th scope="col">2º remanej.</th></tr></thead>
        <tbody>${linhas}</tbody>
      </table>
    </div>`;
}

// Para o status "semdado", use o selo <span class="selo selo--semdado">Sem dado</span>

// (A leitura das notas, os filtros e a renderização dos cards estão no final deste arquivo.)

// =========================================================
// PERFIS (tela inicial, temas e enfeites)
// =========================================================

const perfis = {
  lazaro: {
    nome: "Lázaro",
    cursos: ["Direito", "Ciência da Computação", "Sistemas de Informação"],
    cursosEmoji: ["⚖️", "💻", "🖥️"],
    enfeites: ["☁️", "🐶", "🌱", "⭐", "🥕", "🌾", "🍓", "🐓", "☁️", "🎣", "🌻", "✨"],
  },
  elizabete: {
    nome: "Elizabete",
    cursos: ["Ciência da Computação", "Sistemas de Informação"],
    mesmasFaculdadesDe: "lazaro", // use isso para filtrar só as universidades do Lázaro
    cursosEmoji: ["💻", "🖥️"],
    enfeites: ["🪲", "🕸️", "🔔", "🪡", "🦋", "🕷️", "🌑", "🏮", "🪲", "🕸️", "🔔", "✨"],
  },
  thayna: {
    nome: "Thayná",
    cursos: ["Medicina", "Biomedicina", "História"],
    cursosEmoji: ["🩺", "🔬", "📜"],
    enfeites: ["🌼", "🌻", "🌷", "🌸", "🐝", "🌼", "🌻", "🦋", "🌷", "🌼", "🌸", "🌻"],
  },
  vitoria: {
    nome: "Vitória",
    cursos: ["Psicologia"],
    cursosEmoji: ["🧠", "🛋️"],
    enfeites: ["🐱", "🐈‍⬛", "🐾", "🌙", "🧶", "🔮", "🐱", "🐾", "✨", "🐈", "🌙", "🧶"],
  },
  diego: {
    nome: "Diego",
    cursos: ["Enfermagem"],
    cursosEmoji: ["💉", "🏥"],
    enfeites: ["🐶", "🦴", "🐾", "☕", "🫘", "🐕", "🦴", "☕", "🐾", "🐶", "🫘", "🥐"],
  },
};

let perfilAtual = null;

function renderizarEnfeites(lista) {
  const decor = document.getElementById("decor");
  decor.innerHTML = "";

  lista.forEach((emoji, i) => {
    const item = document.createElement("span");
    const esquerda = i % 2 === 0;
    const x = esquerda ? 1 + ((i * 3) % 6) : 93 - ((i * 5) % 6);
    const y = 4 + i * (92 / lista.length);
    const tamanho = 1.6 + (i % 3) * 0.7;
    const giro = ((i * 37) % 50) - 25;

    item.textContent = emoji;
    item.style.cssText = `left:${x}%;top:${y}%;font-size:${tamanho}rem;transform:rotate(${giro}deg)`;
    decor.appendChild(item);
  });
}

function escolherPerfil(id) {
  perfilAtual = { id, ...perfis[id] };

  document.body.dataset.tema = id;
  document.body.classList.remove("em-inicio");
  document.getElementById("topo-nome").textContent = perfilAtual.nome;

  const chips = document.getElementById("topo-interesses");
  const textos = perfilAtual.cursos.length ? perfilAtual.cursos : ["Escolha os cursos nos filtros"];
  chips.innerHTML = textos.map((t) => `<li>${t}</li>`).join("");

  document.getElementById("topo-enfeite").innerHTML =
    perfilAtual.cursosEmoji.map((e) => `<span>${e}</span>`).join("");

  renderizarEnfeites(perfilAtual.enfeites);
  window.scrollTo(0, 0);

  // Avisa o resto do seu código (ex.: para pré-selecionar o filtro de curso)
  document.dispatchEvent(new CustomEvent("perfil-escolhido", { detail: perfilAtual }));
}

function voltarParaInicio() {
  perfilAtual = null;
  delete document.body.dataset.tema;
  document.body.classList.add("em-inicio");
  document.getElementById("decor").innerHTML = "";
  window.scrollTo(0, 0);
}

document.querySelectorAll("[data-perfil]").forEach((botao) => {
  botao.addEventListener("click", () => escolherPerfil(botao.dataset.perfil));
});
document.getElementById("btn-trocar").addEventListener("click", voltarParaInicio);

// Ofertas que interessam ao perfil. A Elizabete só vê as universidades
// onde o Lázaro também tem algum dos cursos dele (mesmasFaculdadesDe).
function ofertasDoPerfil(perfil) {
  let lista = perfil.cursos.length
    ? ofertas.filter((o) => perfil.cursos.includes(nomeBase(o.curso)))
    : ofertas; // sem cursos definidos (Diego): mostra tudo

  if (perfil.mesmasFaculdadesDe) {
    const outro = perfis[perfil.mesmasFaculdadesDe];
    const universidades = new Set(
      ofertas.filter((o) => outro.cursos.includes(nomeBase(o.curso))).map((o) => o.universidade)
    );
    lista = lista.filter((o) => universidades.has(o.universidade));
  }
  return lista;
}


// =========================================================
// RENDERIZAÇÃO DOS CARDS
// =========================================================

const AREAS = ["linguagens", "humanas", "natureza", "matematica", "redacao"];
const ROTULOS_AREA = { linguagens: "Ling.", humanas: "Hum.", natureza: "Nat.", matematica: "Mat.", redacao: "Red." };

// status -> [classe do selo/card, texto]
const SELOS = {
  aprovado: ["aprovado", "Você passa"],
  quase: ["quase", "Quase lá"],
  abaixo: ["abaixo", "Abaixo do corte"],
  semdado: ["semdado", "Sem dado"],
  semnota: ["semdado", "Informe suas notas"],
};

const fmtNum = (v) => (v == null ? "—" : v.toFixed(2).replace(".", ","));
const el = (id) => document.getElementById(id);

// Devolve as 5 notas, ou null se alguma estiver vazia
function lerNotas() {
  const form = el("form-notas");
  const notas = {};
  for (const area of AREAS) {
    const texto = form.elements[area].value.trim();
    if (texto === "" || isNaN(parseFloat(texto))) return null;
    notas[area] = Math.min(1000, Math.max(0, parseFloat(texto)));
  }
  return notas;
}

function statusDaOferta(media, corte) {
  if (corte == null) return "semdado";
  if (media == null) return "semnota";
  return classificar(media, corte);
}

// Modalidade escolhida dentro de cada card (posição do curso -> tipo)
const modalidadeEscolhida = new Map();

function modalidadeDoCard(o) {
  const tipo = modalidadeEscolhida.get(ofertas.indexOf(o));
  return o.modalidades.find((m) => m.tipo === tipo) ?? o.modalidades[0];
}

function montarItem(o, notas, ano, etapa) {
  const m = modalidadeDoCard(o);
  const media = notas ? calcularMedia(notas, o.pesos) : null;
  const corte = corteDeReferencia(m, ano, etapa);
  const diff = media != null && corte != null ? media - corte : null;
  return { o, m, media, corte, diff, status: statusDaOferta(media, corte) };
}

function htmlCard(item, ano, etapa) {
  const { o, m, media, corte, status, diff } = item;
  const id = ofertas.indexOf(o);
  const [classe, texto] = SELOS[status];
  const diffTxt = diff == null ? "—" : (diff >= 0 ? "+" : "−") + fmtNum(Math.abs(diff));
  const pesos = AREAS.map((a) => `<li>${ROTULOS_AREA[a]} <b>${String(o.pesos[a]).replace(".", ",")}</b></li>`).join("");
  const largura = media == null ? 0 : Math.min(100, media / 10);
  const marcaCorte = corte == null ? "" : `<div class="barra__corte" style="left: ${Math.min(100, corte / 10)}%"></div>`;

  const municipio = o.cidade.split(",")[0].trim();
  const campus = o.campus && o.campus.toLowerCase() !== municipio.toLowerCase() ? ` · ${o.campus}` : "";

  const chips = o.modalidades.map((x) => `
        <button type="button" class="modalidade${x.tipo === m.tipo ? " modalidade--ativa" : ""}"
                data-card="${id}" data-tipo="${x.tipo}" aria-pressed="${x.tipo === m.tipo}">${x.nome}</button>`).join("");

  return `
    <li class="curso curso--${classe}" id="card-${id}">
      <div class="curso__cabecalho">
        <div>
          <h3 class="curso__nome">${o.curso}</h3>
          <p class="curso__instituicao">${o.universidade}${campus} · ${o.cidade}</p>
        </div>
        <span class="selo selo--${classe}">${texto}</span>
      </div>

      <div class="modalidades" role="group" aria-label="Modalidade de ingresso">${chips}
      </div>
      ${m.obs ? `<p class="curso__obs">${m.obs}</p>` : ""}

      <ul class="pesos" aria-label="Pesos das áreas">${pesos}</ul>

      <div class="curso__numeros">
        <div><span class="rotulo">Sua média</span><strong class="numero">${fmtNum(media)}</strong></div>
        <div><span class="rotulo">Nota de corte (${ano}, ${ETAPAS.find((e) => e.id === etapa).nome.toLowerCase()})</span><strong class="numero numero--corte">${fmtNum(corte)}</strong></div>
        <div><span class="rotulo">Diferença</span><strong class="numero numero--diferenca">${diffTxt}</strong></div>
      </div>

      <div class="barra" role="img" aria-label="Sua média: ${fmtNum(media)}. Nota de corte: ${fmtNum(corte)}.">
        <div class="barra__preenchimento" style="width: ${largura}%"></div>
        ${marcaCorte}
      </div>

      ${htmlHistorico(m, media, ano, etapa)}
    </li>`;
}

function renderizar() {
  const lista = perfilAtual ? ofertasDoPerfil(perfilAtual) : [];
  const notas = lerNotas();
  const ano = el("filtro-ano").value;
  const etapa = el("filtro-etapa").value;

  const busca = el("filtro-busca").value.trim().toLowerCase();
  const fUni = el("filtro-universidade").value;
  const fCurso = el("filtro-curso").value;
  const fStatus = el("filtro-status").value;

  const itens = lista
    .filter((o) => !fUni || o.universidade === fUni)
    .filter((o) => !fCurso || o.curso === fCurso)
    .filter((o) => !busca || `${o.curso} ${o.universidade} ${o.campus} ${o.cidade}`.toLowerCase().includes(busca))
    .map((o) => montarItem(o, notas, ano, etapa))
    .filter((i) => !fStatus || i.status === fStatus);

  // quem está mais perto de passar (ou já passa) aparece primeiro
  itens.sort((a, b) => {
    if (a.diff != null && b.diff != null) return b.diff - a.diff;
    if (a.diff != null) return -1;
    if (b.diff != null) return 1;
    return `${a.o.universidade}${a.o.curso}`.localeCompare(`${b.o.universidade}${b.o.curso}`, "pt-BR");
  });

  el("lista-cursos").innerHTML = itens.map((i) => htmlCard(i, ano, etapa)).join("");
  el("total-resultados").textContent = itens.length;
  el("total-rotulo").textContent = itens.length === 1 ? "curso encontrado" : "cursos encontrados";
  el("vazio").hidden = itens.length > 0;
}

// Trocar a modalidade mexe só naquele card (a ordem da lista não muda na hora)
el("lista-cursos").addEventListener("click", (ev) => {
  const botao = ev.target.closest("button.modalidade");
  if (!botao) return;

  const id = Number(botao.dataset.card);
  modalidadeEscolhida.set(id, botao.dataset.tipo);

  const item = montarItem(ofertas[id], lerNotas(), el("filtro-ano").value, el("filtro-etapa").value);
  const card = el(`card-${id}`);
  card.outerHTML = htmlCard(item, el("filtro-ano").value, el("filtro-etapa").value);
  el(`card-${id}`).querySelector(`[data-tipo="${botao.dataset.tipo}"]`).focus();
});

function atualizarMediaSimples() {
  const notas = lerNotas();
  const soma = notas ? AREAS.reduce((s, a) => s + notas[a], 0) : null;
  el("media-simples").textContent = notas ? fmtNum(soma / AREAS.length) : "—";
}

function atualizar() {
  atualizarMediaSimples();
  renderizar();
}

function preencherFiltros(lista) {
  const unicos = (campo) => [...new Set(lista.map((o) => o[campo]))].sort((a, b) => a.localeCompare(b, "pt-BR"));
  const montar = (id, valores, rotulo) => {
    el(id).innerHTML = `<option value="">${rotulo}</option>` + valores.map((v) => `<option value="${v}">${v}</option>`).join("");
  };
  montar("filtro-universidade", unicos("universidade"), "Todas");
  montar("filtro-curso", unicos("curso"), "Todos");
  el("filtro-busca").value = "";
  el("filtro-status").value = "";
}

// Quando alguém escolhe o perfil: monta os filtros e mostra os cursos dela(e)
document.addEventListener("perfil-escolhido", (e) => {
  preencherFiltros(ofertasDoPerfil(e.detail));
  atualizar();
});

// Recalcula enquanto digita e quando mexe nos filtros
el("form-notas").addEventListener("input", atualizar);
el("form-notas").addEventListener("submit", (e) => { e.preventDefault(); atualizar(); });
el("form-notas").addEventListener("reset", () => setTimeout(atualizar, 0));

["filtro-busca", "filtro-universidade", "filtro-curso", "filtro-status", "filtro-ano", "filtro-etapa"]
  .forEach((id) => el(id).addEventListener("input", renderizar));