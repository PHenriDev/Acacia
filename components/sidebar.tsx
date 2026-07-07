"use client";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, Users, Calendar, BarChart2, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { setAuth } from "@/lib/store";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/dashboard",  label: "Dashboard",  icon: LayoutDashboard, section: "Principal" },
  { href: "/pacientes",  label: "Pacientes",  icon: Users,            section: "Principal" },
  { href: "/agenda",     label: "Agenda",     icon: Calendar,         section: "Gestão"    },
  { href: "/relatorios", label: "Relatórios", icon: BarChart2,        section: "Gestão"    },
];

function NavItem({ href, label, icon: Icon, active }: { href: string; label: string; icon: React.ElementType; active: boolean }) {
  const router = useRouter();
  return (
    <motion.button whileHover={{ x: 3 }} whileTap={{ scale: 0.97 }}
      onClick={() => router.push(href)}
      className={cn("w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all text-left",
        active ? "bg-ouro-500/20 text-ouro-400 font-medium" : "text-white/40 hover:text-white/75 hover:bg-white/5"
      )}
    >
      <Icon size={15} className={active ? "text-ouro-400" : "text-white/30"} />
      {label}
      {active && <motion.div layoutId="dot" className="ml-auto w-1.5 h-1.5 rounded-full bg-ouro-400" />}
    </motion.button>
  );
}

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  function handleLogout() { setAuth(false); router.push("/login"); }

  const content = (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-5 py-6 border-b border-ouro-500/15">
        <div className="bg-white rounded-xl p-1.5 flex-shrink-0">
          <Image src="/logo.jpeg" alt="Acacia" width={36} height={36} className="object-contain" />
        </div>
        <div>
          <p className="font-serif text-lg font-light text-ouro-400 tracking-[3px]">Acacia</p>
          <p className="text-[9px] text-ouro-500/40 tracking-[1.5px] uppercase mt-0.5">Psicologia</p>
        </div>
      </div>
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {["Principal","Gestão"].map(sec => (
          <div key={sec} className="mb-2">
            <p className="text-[9px] text-ouro-500/30 tracking-[1.5px] uppercase px-3 pt-3 pb-1.5">{sec}</p>
            {NAV.filter(n => n.section === sec).map(n => (
              <NavItem key={n.href} {...n} active={pathname.startsWith(n.href)} />
            ))}
          </div>
        ))}
      </nav>
      <div className="p-3 border-t border-ouro-500/10">
        <motion.button whileHover={{ x: 3 }} onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-white/25 hover:text-white/50 transition-colors">
          <LogOut size={14} /> Sair da sessão
        </motion.button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden md:flex w-[240px] flex-shrink-0 bg-marrom-500 border-r border-ouro-500/15 flex-col fixed top-0 left-0 bottom-0 z-40">
        {content}
      </aside>

      {/* Mobile topbar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-marrom-500 border-b border-ouro-500/15 z-40 flex items-center justify-between px-4">
        <button onClick={() => setOpen(true)} className="text-ouro-400 p-1"><Menu size={22} /></button>
        <p className="font-serif text-xl font-light text-ouro-400 tracking-[3px]">Acacia</p>
        <div className="w-8" />
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)} className="fixed inset-0 bg-black/50 z-50 md:hidden" />
            <motion.aside initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed top-0 left-0 bottom-0 w-[260px] bg-marrom-500 z-50 md:hidden flex flex-col">
              <button onClick={() => setOpen(false)} className="absolute top-4 right-4 text-ouro-400/60 hover:text-ouro-400"><X size={20} /></button>
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-marrom-500 border-t border-ouro-500/15 z-40 flex">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <button key={href} onClick={() => router.push(href)}
              className={cn("flex-1 flex flex-col items-center justify-center gap-1 py-2.5 text-[9px] tracking-wide uppercase transition-colors",
                active ? "text-ouro-400" : "text-white/30")}>
              <Icon size={18} />{label}
            </button>
          );
        })}
      </nav>
    </>
  );
}
