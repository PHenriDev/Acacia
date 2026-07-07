"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { USUARIOS } from "@/lib/data";
import { setAuth } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter();
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setErro(""); setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    if (USUARIOS[usuario] && USUARIOS[usuario] === senha) {
      setAuth(true); router.push("/dashboard");
    } else {
      setErro("Usuário ou chave de acesso incorretos."); setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-marrom-500 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage:"radial-gradient(circle, #E8C97A 1px, transparent 1px)", backgroundSize:"28px 28px" }} />
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-ouro-500/5 blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-ouro-400/5 blur-3xl" />

      <motion.div initial={{ opacity:0, y:24, scale:0.97 }} animate={{ opacity:1, y:0, scale:1 }}
        transition={{ duration:0.5, ease:[0.16,1,0.3,1] }}
        className="relative bg-creme rounded-3xl p-10 w-full max-w-sm shadow-premium text-center">

        <motion.div initial={{ opacity:0, scale:0.8 }} animate={{ opacity:1, scale:1 }}
          transition={{ delay:0.15, duration:0.5 }} className="flex justify-center mb-2">
          <Image src="/logo.jpeg" alt="Acacia" width={190} height={190} className="object-contain mix-blend-multiply" priority />
        </motion.div>

        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.25 }}>
          <h1 className="font-serif text-4xl font-light text-ouro-500 tracking-[6px] mb-1">Acacia</h1>
          <p className="text-xs text-marrom-300 tracking-[2px] uppercase mb-8">Sistema para Psicólogos</p>
        </motion.div>

        <motion.form initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3 }}
          onSubmit={handleLogin} className="space-y-3">
          <input type="text" placeholder="Usuário" required value={usuario}
            onChange={e => { setUsuario(e.target.value); setErro(""); }}
            className="w-full px-4 py-3 bg-white border border-ouro-200 rounded-xl text-sm text-marrom-500 placeholder-marrom-200 outline-none focus:border-ouro-500 transition-colors" />
          <div className="relative">
            <input type={showPwd ? "text" : "password"} placeholder="Chave de acesso" required value={senha}
              onChange={e => { setSenha(e.target.value); setErro(""); }}
              className="w-full px-4 py-3 pr-11 bg-white border border-ouro-200 rounded-xl text-sm text-marrom-500 placeholder-marrom-200 outline-none focus:border-ouro-500 transition-colors" />
            <button type="button" onClick={() => setShowPwd(!showPwd)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-marrom-200 hover:text-marrom-400 transition-colors">
              {showPwd ? <EyeOff size={16}/> : <Eye size={16}/>}
            </button>
          </div>
          <AnimatePresence>
            {erro && (
              <motion.p initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:"auto" }} exit={{ opacity:0, height:0 }}
                className="text-red-500 text-xs text-left px-1">{erro}</motion.p>
            )}
          </AnimatePresence>
          <button type="submit" disabled={loading}
            className="w-full py-3 mt-1 bg-marrom-500 text-ouro-400 rounded-xl text-xs font-medium tracking-[2px] uppercase hover:bg-marrom-400 active:scale-[0.98] transition-all disabled:opacity-70 flex items-center justify-center gap-2">
            {loading ? <><Loader2 size={14} className="animate-spin"/>Entrando...</> : "Entrar"}
          </button>
        </motion.form>
        <p className="text-xs text-marrom-200 mt-6">Demo: <span className="text-ouro-500">admin</span> / <span className="text-ouro-500">acacia2024</span></p>
      </motion.div>
    </div>
  );
}
