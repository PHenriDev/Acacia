import { supabase } from "./supabase";
import { Paciente } from "./data";

// ── PACIENTES ──

export async function getPacientes(): Promise<Paciente[]> {
  const { data, error } = await supabase
    .from("pacientes")
    .select("*")
    .order("criado_em", { ascending: false });

  if (error) { console.error("Erro ao buscar pacientes:", error); return []; }

  return (data ?? []).map(p => ({
    id:              p.id,
    nome:            p.nome,
    iniciais:        p.iniciais,
    status:          p.status,
    sessoes:         p.sessoes,
    ultimaConsulta:  p.ultima_consulta,
    proximaConsulta: p.proxima_consulta,
    abordagem:       p.abordagem,
    telefone:        p.telefone,
    email:           p.email,
    nascimento:      p.nascimento,
    queixa:          p.queixa,
  }));
}

export async function addPaciente(p: Omit<Paciente, "id" | "iniciais">): Promise<Paciente | null> {
  const iniciais = p.nome.split(" ").slice(0, 2).map(w => w[0]).join("").toUpperCase();

  const { data, error } = await supabase
    .from("pacientes")
    .insert({
      nome:             p.nome,
      iniciais,
      status:           p.status,
      sessoes:          p.sessoes ?? 0,
      ultima_consulta:  p.ultimaConsulta ?? "—",
      proxima_consulta: p.proximaConsulta ?? "—",
      abordagem:        p.abordagem,
      telefone:         p.telefone,
      email:            p.email,
      nascimento:       p.nascimento,
      queixa:           p.queixa,
    })
    .select()
    .single();

  if (error) { console.error("Erro ao adicionar paciente:", error); return null; }
  return { ...p, id: data.id, iniciais };
}

export async function updatePaciente(id: string | number, p: Partial<Paciente>): Promise<void> {
  const iniciais = p.nome
    ? p.nome.split(" ").slice(0, 2).map(w => w[0]).join("").toUpperCase()
    : undefined;

  const { error } = await supabase
    .from("pacientes")
    .update({
      ...(p.nome            && { nome:             p.nome            }),
      ...(iniciais          && { iniciais                            }),
      ...(p.status          && { status:           p.status          }),
      ...(p.abordagem       && { abordagem:        p.abordagem       }),
      ...(p.telefone        && { telefone:         p.telefone        }),
      ...(p.email           && { email:            p.email           }),
      ...(p.nascimento      && { nascimento:       p.nascimento      }),
      ...(p.queixa          && { queixa:           p.queixa          }),
      ...(p.ultimaConsulta  && { ultima_consulta:  p.ultimaConsulta  }),
      ...(p.proximaConsulta && { proxima_consulta: p.proximaConsulta }),
    })
    .eq("id", id);

  if (error) console.error("Erro ao atualizar paciente:", error);
}

export async function deletePaciente(id: string | number): Promise<void> {
  const { error } = await supabase.from("pacientes").delete().eq("id", id);
  if (error) console.error("Erro ao deletar paciente:", error);
}

// ── AUTH ──

const AUTH_KEY = "acacia_auth";

export function setAuth(v: boolean) {
  if (typeof window === "undefined") return;
  v ? sessionStorage.setItem(AUTH_KEY, "1") : sessionStorage.removeItem(AUTH_KEY);
}

export function getAuth(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(AUTH_KEY) === "1";
}
