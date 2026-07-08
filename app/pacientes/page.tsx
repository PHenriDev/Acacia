"use client";
import { useState, useMemo, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Plus, Search, Trash2, Pencil, ChevronRight, Loader2 } from "lucide-react";
import AppLayout from "@/components/app-layout";
import StatusBadge from "@/components/status-badge";
import PatientModal from "@/components/patient-modal";
import { getPacientes, addPaciente, updatePaciente, deletePaciente } from "@/lib/store";
import { Paciente, Status } from "@/lib/data";

const FILTROS: { label: string; value: Status | "todos" }[] = [
  { label: "Todos",           value: "todos"           },
  { label: "Ativos",          value: "Ativo"           },
  { label: "Inativos",        value: "Inativo"         },
  { label: "Alta",            value: "Alta"            },
  { label: "Lista de espera", value: "Lista de espera" },
];

export default function PacientesPage() {
  const router = useRouter();
  const [pacientes, setPacientes] = useState<Paciente[]>([]);
  const [loading,   setLoading  ] = useState(true);
  const [busca,     setBusca    ] = useState("");
  const [filtro,    setFiltro   ] = useState<Status | "todos">("todos");
  const [modalOpen, setModalOpen] = useState(false);
  const [editando,  setEditando ] = useState<Paciente | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    const data = await getPacientes();
    setPacientes(data);
    setLoading(false);
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const lista = useMemo(() =>
    pacientes
      .filter(p => filtro === "todos" || p.status === filtro)
      .filter(p => p.nome.toLowerCase().includes(busca.toLowerCase())),
    [pacientes, filtro, busca]);

  async function handleSave(data: Omit<Paciente, "id" | "iniciais">) {
    if (editando) await updatePaciente(editando.id, data);
    else await addPaciente(data);
    await refresh();
    setEditando(null);
  }

  async function handleDelete(id: string | number, nome: string) {
    if (!confirm(`Remover ${nome}?`)) return;
    await deletePaciente(id);
    await refresh();
  }

  return (
    <AppLayout>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-serif text-3xl font-light text-marrom-500">Pacientes</h1>
          <p className="text-sm text-marrom-300 mt-1">
            {loading ? "Carregando..." : `${lista.length} paciente${lista.length !== 1 ? "s" : ""} encontrado${lista.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          onClick={() => { setEditando(null); setModalOpen(true); }}
          className="flex items-center gap-2 bg-marrom-500 text-ouro-400 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-marrom-400 transition-colors shadow-card">
          <Plus size={16} /> Novo Paciente
        </motion.button>
      </div>

      <div className="bg-white rounded-2xl border border-ouro-200/60 shadow-card overflow-hidden">
        <div className="px-5 py-4 border-b border-ouro-100">
          <div className="relative mb-3">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-marrom-200" />
            <input placeholder="Buscar paciente..." value={busca} onChange={e => setBusca(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-creme border border-ouro-200 rounded-xl text-sm text-marrom-500 placeholder-marrom-200 outline-none focus:border-ouro-500 transition-colors" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {FILTROS.map(f => (
              <button key={f.value} onClick={() => setFiltro(f.value)}
                className={`px-3 py-1.5 rounded-full text-xs transition-all ${filtro === f.value ? "bg-marrom-500 text-ouro-400 font-medium" : "bg-ouro-100/50 text-marrom-300 hover:bg-ouro-100"}`}>
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-20 gap-3 text-marrom-300">
            <Loader2 size={18} className="animate-spin text-ouro-500" />
            <span className="text-sm">Carregando pacientes...</span>
          </div>
        )}

        {/* Desktop */}
        {!loading && (
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-creme/60">
                  {["Paciente","Status","Sessões","Última consulta","Próxima consulta",""].map(h => (
                    <th key={h} className="text-left text-[10px] uppercase tracking-[0.8px] text-marrom-300 px-5 py-3 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {lista.map((p, i) => (
                    <motion.tr key={p.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-t border-ouro-100/60 hover:bg-ouro-50/30 transition-colors group">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-ouro-100 border border-ouro-200 flex items-center justify-center text-xs font-medium text-ouro-600 flex-shrink-0">{p.iniciais}</div>
                          <span className="text-sm font-medium text-marrom-500">{p.nome}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5"><StatusBadge status={p.status} /></td>
                      <td className="px-5 py-3.5 text-sm text-marrom-300">{p.sessoes} sessões</td>
                      <td className="px-5 py-3.5 text-sm text-marrom-300">{p.ultimaConsulta}</td>
                      <td className="px-5 py-3.5 text-sm text-marrom-300">{p.proximaConsulta}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => router.push(`/pacientes/${p.id}`)} className="p-1.5 rounded-lg hover:bg-ouro-100 text-marrom-300 hover:text-marrom-500 transition-colors"><ChevronRight size={14} /></button>
                          <button onClick={() => { setEditando(p); setModalOpen(true); }} className="p-1.5 rounded-lg hover:bg-ouro-100 text-marrom-300 hover:text-ouro-600 transition-colors"><Pencil size={14} /></button>
                          <button onClick={() => handleDelete(p.id, p.nome)} className="p-1.5 rounded-lg hover:bg-red-50 text-marrom-200 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
            {lista.length === 0 && <div className="text-center py-16 text-marrom-200 text-sm">Nenhum paciente encontrado.</div>}
          </div>
        )}

        {/* Mobile */}
        {!loading && (
          <div className="md:hidden divide-y divide-ouro-100">
            {lista.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                className="px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer" onClick={() => router.push(`/pacientes/${p.id}`)}>
                  <div className="w-10 h-10 rounded-full bg-ouro-100 border border-ouro-200 flex items-center justify-center text-sm font-medium text-ouro-600 flex-shrink-0">{p.iniciais}</div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-marrom-500 truncate">{p.nome}</p>
                    <div className="mt-0.5"><StatusBadge status={p.status} /></div>
                  </div>
                </div>
                <div className="flex gap-1 ml-3">
                  <button onClick={() => { setEditando(p); setModalOpen(true); }} className="p-2 text-marrom-200 hover:text-ouro-500"><Pencil size={14} /></button>
                  <button onClick={() => handleDelete(p.id, p.nome)} className="p-2 text-marrom-200 hover:text-red-500"><Trash2 size={14} /></button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <PatientModal open={modalOpen} onClose={() => { setModalOpen(false); setEditando(null); }}
        onSave={handleSave} inicial={editando} />
    </AppLayout>
  );
}
