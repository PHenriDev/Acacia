"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Paciente, Status } from "@/lib/data";

interface Props { open: boolean; onClose: () => void; onSave: (data: Omit<Paciente, "id"|"iniciais">) => void; inicial?: Paciente | null; }

const ABORDAGENS = ["Terapia Cognitivo-Comportamental","Psicanálise","Gestalt","Humanista","EMDR","Outro"];
const STATUS_OPTS: Status[] = ["Ativo","Lista de espera","Inativo"];
const INPUT = "w-full px-3.5 py-2.5 bg-creme border border-ouro-200 rounded-xl text-sm text-marrom-500 placeholder-marrom-200 outline-none focus:border-ouro-500 transition-colors";

export default function PatientModal({ open, onClose, onSave, inicial }: Props) {
  const empty = { nome:"", nascimento:"", telefone:"", email:"", status:"Ativo" as Status, abordagem:"Terapia Cognitivo-Comportamental", queixa:"" };
  const [form, setForm] = useState(empty);

  useEffect(() => {
    setForm(inicial ? { nome:inicial.nome, nascimento:inicial.nascimento, telefone:inicial.telefone, email:inicial.email, status:inicial.status, abordagem:inicial.abordagem, queixa:inicial.queixa } : empty);
  }, [inicial, open]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSave({ ...form, sessoes: inicial?.sessoes ?? 0, ultimaConsulta: inicial?.ultimaConsulta ?? "—", proximaConsulta: inicial?.proximaConsulta ?? "—" });
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            onClick={onClose} className="absolute inset-0 bg-marrom-600/50 backdrop-blur-sm" />
          <motion.div initial={{ opacity:0, scale:0.95, y:16 }} animate={{ opacity:1, scale:1, y:0 }} exit={{ opacity:0, scale:0.95, y:16 }}
            transition={{ type:"spring", damping:28, stiffness:300 }}
            className="relative bg-white rounded-3xl p-8 w-full max-w-lg shadow-premium z-10 max-h-[90vh] overflow-y-auto">
            <button onClick={onClose} className="absolute top-5 right-5 text-marrom-200 hover:text-marrom-400 transition-colors"><X size={20}/></button>
            <h2 className="font-serif text-2xl font-light text-marrom-500 mb-6">{inicial ? "Editar Paciente" : "Novo Paciente"}</h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="text-[10px] text-marrom-300 uppercase tracking-[0.8px] block mb-1.5">Nome completo *</label>
                <input required className={INPUT} placeholder="Nome do paciente" value={form.nome} onChange={e => setForm(f => ({...f, nome:e.target.value}))} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-marrom-300 uppercase tracking-[0.8px] block mb-1.5">Nascimento</label>
                  <input type="date" className={INPUT} value={form.nascimento} onChange={e => setForm(f => ({...f, nascimento:e.target.value}))} />
                </div>
                <div>
                  <label className="text-[10px] text-marrom-300 uppercase tracking-[0.8px] block mb-1.5">Telefone</label>
                  <input className={INPUT} placeholder="(00) 00000-0000" value={form.telefone} onChange={e => setForm(f => ({...f, telefone:e.target.value}))} />
                </div>
              </div>
              <div>
                <label className="text-[10px] text-marrom-300 uppercase tracking-[0.8px] block mb-1.5">Email</label>
                <input type="email" className={INPUT} placeholder="email@exemplo.com" value={form.email} onChange={e => setForm(f => ({...f, email:e.target.value}))} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-marrom-300 uppercase tracking-[0.8px] block mb-1.5">Status</label>
                  <select className={INPUT} value={form.status} onChange={e => setForm(f => ({...f, status:e.target.value as Status}))}>
                    {STATUS_OPTS.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-marrom-300 uppercase tracking-[0.8px] block mb-1.5">Abordagem</label>
                  <select className={INPUT} value={form.abordagem} onChange={e => setForm(f => ({...f, abordagem:e.target.value}))}>
                    {ABORDAGENS.map(a => <option key={a}>{a}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[10px] text-marrom-300 uppercase tracking-[0.8px] block mb-1.5">Queixa principal</label>
                <textarea rows={3} className={INPUT} placeholder="Motivo do acompanhamento..." value={form.queixa} onChange={e => setForm(f => ({...f, queixa:e.target.value}))} />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={onClose} className="flex-1 py-3 rounded-xl border border-ouro-200 text-sm text-marrom-400 hover:bg-ouro-100/50 transition-colors">Cancelar</button>
                <button type="submit" className="flex-1 py-3 rounded-xl bg-marrom-500 text-ouro-400 text-sm font-medium hover:bg-marrom-400 transition-all active:scale-[0.98]">
                  {inicial ? "Salvar alterações" : "Cadastrar paciente"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
