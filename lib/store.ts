"use client";
import { Paciente, PACIENTES_INICIAIS } from "./data";

const KEY = "acacia_pacientes";
const AUTH_KEY = "acacia_auth";

export function getPacientes(): Paciente[] {
  if (typeof window === "undefined") return PACIENTES_INICIAIS;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : PACIENTES_INICIAIS;
  } catch { return PACIENTES_INICIAIS; }
}

export function savePacientes(list: Paciente[]) {
  if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(list));
}

export function addPaciente(p: Omit<Paciente, "id" | "iniciais">): Paciente {
  const list = getPacientes();
  const iniciais = p.nome.split(" ").slice(0,2).map(w => w[0]).join("").toUpperCase();
  const novo = { ...p, id: Date.now(), iniciais };
  savePacientes([novo, ...list]);
  return novo;
}

export function updatePaciente(id: number, data: Partial<Paciente>) {
  savePacientes(getPacientes().map(p =>
    p.id === id ? { ...p, ...data, iniciais: (data.nome ?? p.nome).split(" ").slice(0,2).map(w => w[0]).join("").toUpperCase() } : p
  ));
}

export function deletePaciente(id: number) {
  savePacientes(getPacientes().filter(p => p.id !== id));
}

export function setAuth(v: boolean) {
  if (typeof window === "undefined") return;
  v ? sessionStorage.setItem(AUTH_KEY, "1") : sessionStorage.removeItem(AUTH_KEY);
}

export function getAuth(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(AUTH_KEY) === "1";
}
