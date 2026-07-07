"use client";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Plus, Clock } from "lucide-react";
import AppLayout from "@/components/app-layout";
import StatsCard from "@/components/stats-card";
import { getPacientes } from "@/lib/store";
import { dataHoje } from "@/lib/utils";

const SEMANA = [{ d:"Seg",n:3 },{ d:"Ter",n:4 },{ d:"Qua",n:2 },{ d:"Qui",n:3 },{ d:"Sex",n:1 }];
const MAX = 4;
const HOJE = [
  { nome:"Mariana Souza", info:"Sessão 12 · TCC",      hora:"14:00" },
  { nome:"Carlos Mendes", info:"Sessão 5 · Ansiedade", hora:"15:30" },
  { nome:"Beatriz Lima",  info:"Sessão 8 · Avaliação", hora:"17:00" },
];

export default function DashboardPage() {
  const router = useRouter();
  const pacientes = getPacientes();
  const ativos   = useMemo(() => pacientes.filter(p => p.status === "Ativo").length,   [pacientes]);
  const inativos = useMemo(() => pacientes.filter(p => p.status === "Inativo").length, [pacientes]);
  const altas    = useMemo(() => pacientes.filter(p => p.status === "Alta").length,    [pacientes]);

  return (
    <AppLayout>
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl font-light text-marrom-500">Dashboard</h1>
          <p className="text-sm text-marrom-300 mt-1">Bem-vinda, Dra. Ana · {dataHoje()}</p>
        </div>
        <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}
          onClick={() => router.push("/pacientes")}
          className="flex items-center gap-2 bg-marrom-500 text-ouro-400 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-marrom-400 transition-colors shadow-card">
          <Plus size={16}/> Novo Paciente
        </motion.button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatsCard label="Total"    value={pacientes.length} badge="Cadastrados"       badgeClass="bg-stone-100 text-stone-600"    delay={0}    />
        <StatsCard label="Ativos"   value={ativos}           badge="Em acompanhamento" badgeClass="bg-emerald-50 text-emerald-700" delay={0.05} />
        <StatsCard label="Inativos" value={inativos}         badge="Sem agendamento"   badgeClass="bg-amber-50 text-amber-700"     delay={0.1}  />
        <StatsCard label="Alta"     value={altas}            badge="Concluído"         badgeClass="bg-ouro-100 text-ouro-600"      delay={0.15} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2 }}
          className="bg-white rounded-2xl border border-ouro-200/60 shadow-card overflow-hidden">
          <div className="px-6 py-4 border-b border-ouro-100">
            <p className="text-sm font-medium text-marrom-500">Consultas esta semana</p>
          </div>
          <div className="px-6 py-5 space-y-3">
            {SEMANA.map(({ d, n }, i) => (
              <div key={d} className="flex items-center gap-3">
                <span className="text-xs text-marrom-300 w-7">{d}</span>
                <div className="flex-1 h-2 bg-ouro-100 rounded-full overflow-hidden">
                  <motion.div initial={{ width:0 }} animate={{ width:`${(n/MAX)*100}%` }}
                    transition={{ delay:0.3+i*0.07, duration:0.6, ease:"easeOut" }}
                    className="h-full bg-ouro-500 rounded-full" />
                </div>
                <span className="text-xs text-marrom-300 w-4 text-right">{n}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.25 }}
          className="bg-white rounded-2xl border border-ouro-200/60 shadow-card overflow-hidden">
          <div className="px-6 py-4 border-b border-ouro-100 flex items-center gap-2">
            <Clock size={14} className="text-ouro-500"/>
            <p className="text-sm font-medium text-marrom-500">Consultas de hoje</p>
          </div>
          {HOJE.map((c, i) => (
            <motion.div key={c.nome} initial={{ opacity:0, x:-8 }} animate={{ opacity:1, x:0 }}
              transition={{ delay:0.3+i*0.08 }}
              className="flex items-center justify-between px-6 py-4 border-b border-ouro-100/60 last:border-0 hover:bg-ouro-50/40 transition-colors">
              <div>
                <p className="text-sm font-medium text-marrom-500">{c.nome}</p>
                <p className="text-xs text-marrom-300 mt-0.5">{c.info}</p>
              </div>
              <span className="font-serif text-2xl font-light text-ouro-500">{c.hora}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AppLayout>
  );
}
