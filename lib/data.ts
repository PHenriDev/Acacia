export type Status = "Ativo" | "Inativo" | "Alta" | "Lista de espera";

export interface Paciente {
  id: number; nome: string; iniciais: string; status: Status;
  sessoes: number; ultimaConsulta: string; proximaConsulta: string;
  abordagem: string; telefone: string; email: string;
  nascimento: string; queixa: string;
}

export const PACIENTES_INICIAIS: Paciente[] = [
  { id:1,  nome:"Mariana Souza",    iniciais:"MS", status:"Ativo",           sessoes:12, ultimaConsulta:"12/04/2026", proximaConsulta:"18/04/2026 14:00", abordagem:"TCC",         telefone:"(81) 99999-1111", email:"mariana@email.com",  nascimento:"15/03/1990", queixa:"Ansiedade generalizada e dificuldades no trabalho." },
  { id:2,  nome:"Carlos Mendes",    iniciais:"CM", status:"Ativo",           sessoes:5,  ultimaConsulta:"10/04/2026", proximaConsulta:"18/04/2026 15:30", abordagem:"Psicanálise", telefone:"(81) 99999-2222", email:"carlos@email.com",   nascimento:"22/07/1985", queixa:"Depressão e isolamento social." },
  { id:3,  nome:"Beatriz Lima",     iniciais:"BL", status:"Ativo",           sessoes:8,  ultimaConsulta:"09/04/2026", proximaConsulta:"18/04/2026 17:00", abordagem:"Gestalt",     telefone:"(81) 99999-3333", email:"beatriz@email.com",  nascimento:"05/11/1995", queixa:"Transtorno de ansiedade e fobias." },
  { id:4,  nome:"João Pedro",       iniciais:"JP", status:"Ativo",           sessoes:20, ultimaConsulta:"14/04/2026", proximaConsulta:"21/04/2026 09:00", abordagem:"TCC",         telefone:"(81) 99999-4444", email:"joao@email.com",     nascimento:"30/01/1988", queixa:"TOC e rituais compulsivos." },
  { id:5,  nome:"Ana Clara",        iniciais:"AC", status:"Ativo",           sessoes:15, ultimaConsulta:"15/04/2026", proximaConsulta:"22/04/2026 10:00", abordagem:"Humanista",   telefone:"(81) 99999-5555", email:"anaclara@email.com", nascimento:"18/06/1992", queixa:"Luto e dificuldades de relacionamento." },
  { id:6,  nome:"Roberto Melo",     iniciais:"RM", status:"Inativo",         sessoes:3,  ultimaConsulta:"01/02/2026", proximaConsulta:"—",                abordagem:"TCC",         telefone:"(81) 99999-6666", email:"roberto@email.com",  nascimento:"12/09/1978", queixa:"Estresse ocupacional." },
  { id:7,  nome:"Fernanda Lopes",   iniciais:"FL", status:"Ativo",           sessoes:9,  ultimaConsulta:"15/04/2026", proximaConsulta:"22/04/2026 16:00", abordagem:"EMDR",        telefone:"(81) 99999-7777", email:"fernanda@email.com", nascimento:"25/04/1993", queixa:"Trauma e PTSD." },
  { id:8,  nome:"Sofia Rocha",      iniciais:"SR", status:"Ativo",           sessoes:14, ultimaConsulta:"17/04/2026", proximaConsulta:"21/04/2026 09:30", abordagem:"Psicanálise", telefone:"(81) 99999-8888", email:"sofia@email.com",    nascimento:"07/12/1987", queixa:"Conflitos familiares e autoestima." },
  { id:9,  nome:"Diego Neto",       iniciais:"DN", status:"Ativo",           sessoes:6,  ultimaConsulta:"17/04/2026", proximaConsulta:"24/04/2026 13:00", abordagem:"TCC",         telefone:"(81) 99999-9999", email:"diego@email.com",    nascimento:"14/02/1996", queixa:"Fobia social e timidez excessiva." },
  { id:10, nome:"Laura Moura",      iniciais:"LM", status:"Alta",            sessoes:28, ultimaConsulta:"10/03/2026", proximaConsulta:"—",                abordagem:"TCC",         telefone:"(81) 98888-1111", email:"laura@email.com",    nascimento:"03/08/1984", queixa:"Depressão — alta concedida com sucesso." },
  { id:11, nome:"Rodrigo Alves",    iniciais:"RA", status:"Ativo",           sessoes:3,  ultimaConsulta:"05/04/2026", proximaConsulta:"19/04/2026 10:00", abordagem:"Gestalt",     telefone:"(81) 98888-2222", email:"rodrigo@email.com",  nascimento:"19/05/1999", queixa:"Ansiedade universitária." },
  { id:12, nome:"Patrícia Santos",  iniciais:"PS", status:"Inativo",         sessoes:7,  ultimaConsulta:"15/01/2026", proximaConsulta:"—",                abordagem:"Humanista",   telefone:"(81) 98888-3333", email:"patricia@email.com", nascimento:"28/10/1980", queixa:"Síndrome do pânico." },
  { id:13, nome:"Eduardo Costa",    iniciais:"EC", status:"Lista de espera", sessoes:0,  ultimaConsulta:"—",          proximaConsulta:"—",                abordagem:"A definir",   telefone:"(81) 98888-4444", email:"eduardo@email.com",  nascimento:"11/07/2001", queixa:"Dificuldades de concentração e TDAH." },
  { id:14, nome:"Isabela Ferreira", iniciais:"IF", status:"Alta",            sessoes:22, ultimaConsulta:"20/02/2026", proximaConsulta:"—",                abordagem:"Psicanálise", telefone:"(81) 98888-5555", email:"isabela@email.com",  nascimento:"16/09/1991", queixa:"Transtorno alimentar — alta concedida." },
];

export const USUARIOS: Record<string, string> = { admin: "acacia2024", dra_ana: "ana123" };

export const STATUS_CONFIG: Record<Status, { className: string }> = {
  "Ativo":           { className: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" },
  "Inativo":         { className: "bg-stone-100  text-stone-600   ring-1 ring-stone-200"  },
  "Alta":            { className: "bg-amber-50   text-amber-700   ring-1 ring-amber-200"  },
  "Lista de espera": { className: "bg-blue-50    text-blue-700    ring-1 ring-blue-200"   },
};

export function getNotas(p: Paciente) {
  if (p.sessoes === 0) return [];
  return [
    { data: "12/04/2026", sessao: p.sessoes,                texto: "Paciente demonstrou evolução significativa no manejo da ansiedade. Relatou conseguir utilizar as técnicas de respiração diafragmática em situações de estresse. Humor estável. Meta: praticar reestruturação cognitiva no cotidiano." },
    { data: "05/04/2026", sessao: Math.max(1, p.sessoes-1), texto: "Sessão focada em identificação de pensamentos automáticos negativos. Trabalhamos a diferenciação entre fato e interpretação. Tarefa: registro de pensamentos durante a semana." },
    { data: "29/03/2026", sessao: Math.max(1, p.sessoes-2), texto: "Psicoeducação sobre ansiedade. Paciente relatou melhora no sono. Introduzida técnica de mindfulness para uso diário." },
  ];
}
