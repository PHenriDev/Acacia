"use client";
import { motion } from "framer-motion";
import AppLayout from "@/components/app-layout";
import StatsCard from "@/components/stats-card";
import { getPacientes } from "@/lib/store";

const MESES = [{ m:"Nov",n:28 },{ m:"Dez",n:23 },{ m:"Jan",n:33 },{ m:"Fev",n:30 },{ m:"Mar",n:39 },{ m:"Abr",n:47 }];
const MAX = 47;
const DONUT = [{ label:"Ativos",pct:65,cor:"#C49A3C" },{ label:"Inativos",pct:21,cor:"#7A5C47" },{ label:"Alta",pct:14,cor:"#D4AF5A" }];
const R=52, CIRC=2*Math.PI*R;

export default function RelatoriosPage() {
  const total = getPacientes().length;
  let offset = 0;

  return (
    <AppLayout>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-serif text-3xl font-light text-marrom-500">Relatórios</h1>
          <p className="text-sm text-marrom-300 mt-1">Visão geral · Abril 2026</p>
        </div>
        <button className="px-4 py-2.5 rounded-xl border border-ouro-200 text-sm text-marrom-400 hover:bg-ouro-50 transition-colors">
          ⬇ Exportar PDF
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-7">
        <StatsCard label="Consultas no mês" value={47}   badge="+8 vs mês anterior" badgeClass="bg-emerald-50 text-emerald-700" delay={0}    />
        <StatsCard label="Taxa de presença"  value="91%" badge="Acima da média"      badgeClass="bg-emerald-50 text-emerald-700" delay={0.05} />
        <StatsCard label="Cancelamentos"     value={4}   badge="8,5% do total"       badgeClass="bg-amber-50 text-amber-700"     delay={0.1}  />
        <StatsCard label="Novos pacientes"   value={3}   badge="Este mês"            badgeClass="bg-ouro-100 text-ouro-600"      delay={0.15} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2 }}
          className="bg-white rounded-2xl border border-ouro-200/60 shadow-card overflow-hidden">
          <div className="px-6 py-4 border-b border-ouro-100">
            <p className="text-sm font-medium text-marrom-500">Consultas por mês</p>
          </div>
          <div className="px-6 py-5 space-y-3.5">
            {MESES.map(({ m, n }, i) => (
              <div key={m} className="flex items-center gap-3">
                <span className="text-xs text-marrom-300 w-7">{m}</span>
                <div className="flex-1 h-2.5 bg-ouro-100 rounded-full overflow-hidden">
                  <motion.div initial={{ width:0 }} animate={{ width:`${(n/MAX)*100}%` }}
                    transition={{ delay:0.3+i*0.08, duration:0.7, ease:"easeOut" }}
                    className="h-full rounded-full" style={{ background:"linear-gradient(90deg,#C49A3C,#D4AF5A)" }}/>
                </div>
                <span className="text-xs font-medium text-marrom-400 w-6 text-right">{n}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.25 }}
          className="bg-white rounded-2xl border border-ouro-200/60 shadow-card overflow-hidden">
          <div className="px-6 py-4 border-b border-ouro-100">
            <p className="text-sm font-medium text-marrom-500">Distribuição por status</p>
          </div>
          <div className="px-6 py-5 flex items-center gap-8">
            <svg width="160" height="160" viewBox="0 0 160 160">
              <circle cx="80" cy="80" r={R} fill="none" stroke="#EDE0C4" strokeWidth="24"/>
              {DONUT.map(({ pct, cor }) => {
                const da=`${(pct/100)*CIRC} ${CIRC}`;
                const off=-(offset/100)*CIRC;
                offset += pct;
                return (
                  <motion.circle key={cor} cx="80" cy="80" r={R} fill="none" stroke={cor} strokeWidth="24"
                    strokeDasharray={da} strokeDashoffset={off} transform="rotate(-90 80 80)"
                    initial={{ strokeDasharray:`0 ${CIRC}` }} animate={{ strokeDasharray:da }}
                    transition={{ delay:0.4, duration:0.8, ease:"easeOut" }}/>
                );
              })}
              <text x="80" y="75" textAnchor="middle" fontSize="22" fontFamily="Cormorant Garamond" fontWeight="300" fill="#3D2B1F">{total}</text>
              <text x="80" y="90" textAnchor="middle" fontSize="9" fontFamily="Jost" fill="#7A6A5A" letterSpacing="1">pacientes</text>
            </svg>
            <div className="space-y-3">
              {DONUT.map(d => (
                <div key={d.label} className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background:d.cor }}/>
                  <span className="text-sm text-marrom-400">{d.label}</span>
                  <span className="text-sm font-medium text-marrom-500 ml-auto">{d.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
