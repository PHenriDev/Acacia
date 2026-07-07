"use client";
import { motion } from "framer-motion";
import AppLayout from "@/components/app-layout";
import { cn } from "@/lib/utils";

const DIAS = [
  { num:14, dia:"Seg", eventos:[{ hora:"09:00",nome:"Mariana S.",tipo:"normal"},{ hora:"11:00",nome:"João P.",tipo:"confirmado"}] },
  { num:15, dia:"Ter", eventos:[{ hora:"10:00",nome:"Ana C.",tipo:"normal"},{ hora:"14:00",nome:"Roberto M.",tipo:"normal"},{ hora:"16:00",nome:"Fernanda L.",tipo:"confirmado"}] },
  { num:16, dia:"Qua", eventos:[{ hora:"09:30",nome:"Carlos M.",tipo:"normal"},{ hora:"15:00",nome:"Beatriz L.",tipo:"cancelado"}] },
  { num:17, dia:"Qui", eventos:[{ hora:"10:00",nome:"Sofia R.",tipo:"normal"},{ hora:"13:00",nome:"Diego N.",tipo:"normal"},{ hora:"17:00",nome:"Laura M.",tipo:"confirmado"}] },
  { num:18, dia:"Sex", hoje:true, eventos:[{ hora:"14:00",nome:"Mariana S.",tipo:"confirmado"},{ hora:"15:30",nome:"Carlos M.",tipo:"confirmado"},{ hora:"17:00",nome:"Beatriz L.",tipo:"normal"}] },
  { num:19, dia:"Sáb", eventos:[{ hora:"10:00",nome:"Rodrigo A.",tipo:"normal"}] },
];
const PROXIMAS = [
  { nome:"Mariana Souza",  info:"Hoje · Sessão 12",  hora:"14:00" },
  { nome:"Carlos Mendes",  info:"Hoje · Sessão 5",   hora:"15:30" },
  { nome:"Beatriz Lima",   info:"Hoje · Sessão 8",   hora:"17:00" },
  { nome:"Rodrigo Alves",  info:"Sáb 19 · Sessão 3", hora:"10:00" },
  { nome:"Sofia Rocha",    info:"Seg 21 · Sessão 14", hora:"09:30" },
];

function Evento({ hora, nome, tipo }: { hora:string; nome:string; tipo:string }) {
  return (
    <div className={cn("rounded-lg p-1.5 text-[10px] mb-1 border-l-2",
      tipo==="confirmado" && "bg-emerald-50 border-emerald-400 text-emerald-700",
      tipo==="cancelado"  && "bg-red-50 border-red-300 text-red-500 opacity-70",
      tipo==="normal"     && "bg-ouro-100/60 border-ouro-400 text-ouro-700",
    )}>
      <div className="font-medium">{hora}</div>
      <div className="truncate">{nome}</div>
    </div>
  );
}

export default function AgendaPage() {
  return (
    <AppLayout>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-serif text-3xl font-light text-marrom-500">Agenda</h1>
          <p className="text-sm text-marrom-300 mt-1">Semana de 14 a 19 de abril · 2026</p>
        </div>
        <button className="flex items-center gap-2 bg-marrom-500 text-ouro-400 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-marrom-400 transition-colors shadow-card">
          + Agendar
        </button>
      </div>

      <div className="grid md:grid-cols-[1fr_280px] gap-5">
        <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
          className="bg-white rounded-2xl border border-ouro-200/60 shadow-card p-5">
          <div className="grid grid-cols-6 gap-2 mb-3">
            {DIAS.map(d => (
              <div key={d.num} className="text-center">
                <p className="text-[9px] uppercase tracking-wider text-marrom-200 mb-1">{d.dia}</p>
                <p className={cn("font-serif text-xl font-light mb-2", d.hoje ? "text-ouro-500" : "text-marrom-400")}>{d.num}</p>
                {d.eventos.map(e => <Evento key={e.hora} {...e}/>)}
              </div>
            ))}
          </div>
          <div className="flex gap-4 pt-3 border-t border-ouro-100 mt-1">
            {[{cor:"bg-ouro-400",l:"Agendado"},{cor:"bg-emerald-400",l:"Confirmado"},{cor:"bg-red-300",l:"Cancelado"}].map(x => (
              <div key={x.l} className="flex items-center gap-1.5 text-[10px] text-marrom-300">
                <span className={`w-2 h-2 rounded-full ${x.cor}`}/>{x.l}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}
          className="bg-white rounded-2xl border border-ouro-200/60 shadow-card overflow-hidden">
          <div className="px-5 py-4 border-b border-ouro-100">
            <p className="text-sm font-medium text-marrom-500">Próximas consultas</p>
          </div>
          {PROXIMAS.map((c, i) => (
            <motion.div key={c.nome} initial={{ opacity:0, x:8 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.15+i*0.07 }}
              className="flex items-center justify-between px-5 py-3.5 border-b border-ouro-100/60 last:border-0 hover:bg-ouro-50/30 transition-colors">
              <div>
                <p className="text-sm font-medium text-marrom-500">{c.nome}</p>
                <p className="text-xs text-marrom-300 mt-0.5">{c.info}</p>
              </div>
              <span className="font-serif text-xl font-light text-ouro-500">{c.hora}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AppLayout>
  );
}
