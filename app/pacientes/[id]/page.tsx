"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Phone, Mail, Calendar, BookOpen } from "lucide-react";
import AppLayout from "@/components/app-layout";
import StatusBadge from "@/components/status-badge";
import { getPacientes } from "@/lib/store";
import { Paciente, getNotas } from "@/lib/data";

export default function FichaPaciente() {
  const { id } = useParams();
  const router = useRouter();
  const [p, setP] = useState<Paciente|null>(null);
  const [tab, setTab] = useState<"info"|"notas">("info");

  useEffect(() => {
    const found = getPacientes().find(x => x.id === Number(id));
    if (!found) router.replace("/pacientes"); else setP(found);
  }, [id, router]);

  if (!p) return null;
  const notas = getNotas(p);

  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <motion.button whileHover={{ x:-2 }} onClick={() => router.back()}
            className="flex items-center gap-1.5 text-sm text-marrom-300 hover:text-marrom-500 transition-colors">
            <ArrowLeft size={16}/> Voltar
          </motion.button>
          <span className="text-marrom-200">/</span>
          <span className="text-sm text-marrom-400">{p.nome}</span>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-xl border border-ouro-200 text-sm text-marrom-400 hover:bg-ouro-50 transition-colors">Gerar Relatório</button>
          <button className="px-4 py-2 rounded-xl bg-marrom-500 text-ouro-400 text-sm font-medium hover:bg-marrom-400 transition-colors">+ Agendar</button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-ouro-200/60 shadow-card overflow-hidden">
        <div className="p-7 border-b border-ouro-100 flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-ouro-100 border-2 border-ouro-200 flex items-center justify-center text-xl font-medium text-ouro-600 flex-shrink-0">{p.iniciais}</div>
          <div>
            <h2 className="font-serif text-2xl font-light text-marrom-500">{p.nome}</h2>
            <div className="flex items-center gap-3 mt-1.5 flex-wrap">
              <StatusBadge status={p.status}/>
              <span className="text-xs text-marrom-300">{p.abordagem}</span>
              <span className="text-xs text-marrom-300">{p.sessoes} sessões</span>
            </div>
          </div>
        </div>

        <div className="flex border-b border-ouro-100 px-6">
          {(["info","notas"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`relative py-3.5 px-4 text-sm transition-colors ${tab===t ? "text-ouro-600 font-medium" : "text-marrom-300 hover:text-marrom-400"}`}>
              {t === "info" ? "Informações" : "Notas de Sessão"}
              {tab===t && <motion.div layoutId="tabLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-ouro-500 rounded-full"/>}
            </button>
          ))}
        </div>

        <div className="p-7">
          {tab === "info" && (
            <motion.div initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                {[
                  { icon:Calendar, label:"Data de nascimento", value:p.nascimento||"—" },
                  { icon:Phone,    label:"Telefone",            value:p.telefone||"—"  },
                  { icon:Mail,     label:"Email",               value:p.email||"—"     },
                  { icon:BookOpen, label:"Abordagem",           value:p.abordagem       },
                  { icon:Calendar, label:"Última consulta",     value:p.ultimaConsulta  },
                  { icon:Calendar, label:"Próxima consulta",    value:p.proximaConsulta },
                ].map(({ icon:Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3 p-4 bg-creme rounded-xl">
                    <Icon size={14} className="text-ouro-500 mt-0.5 flex-shrink-0"/>
                    <div>
                      <p className="text-[10px] text-marrom-300 uppercase tracking-[0.8px] mb-1">{label}</p>
                      <p className="text-sm text-marrom-500">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
              {p.queixa && (
                <div className="p-5 bg-creme rounded-xl border-l-2 border-ouro-400">
                  <p className="text-[10px] text-marrom-300 uppercase tracking-[0.8px] mb-2">Queixa principal</p>
                  <p className="text-sm text-marrom-500 leading-relaxed">{p.queixa}</p>
                </div>
              )}
            </motion.div>
          )}
          {tab === "notas" && (
            <motion.div initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} className="space-y-4">
              {notas.length === 0 && <p className="text-center py-12 text-sm text-marrom-200">Nenhuma nota registrada.</p>}
              {notas.map((n, i) => (
                <motion.div key={i} initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.07 }}
                  className="p-5 bg-creme rounded-xl border border-ouro-100">
                  <p className="text-[11px] text-marrom-300 mb-2">{n.data} — Sessão {n.sessao}</p>
                  <p className="text-sm text-marrom-500 leading-relaxed">{n.texto}</p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
