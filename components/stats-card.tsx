"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props { label: string; value: number | string; badge: string; badgeClass?: string; delay?: number; }

export default function StatsCard({ label, value, badge, badgeClass = "bg-ouro-100 text-ouro-600", delay = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -2 }}
      className="bg-white rounded-2xl p-5 border border-ouro-200/60 shadow-card"
    >
      <p className="text-[10px] text-marrom-300 uppercase tracking-[1px] mb-3">{label}</p>
      <p className="font-serif text-5xl font-light text-marrom-500 leading-none mb-3">{value}</p>
      <span className={cn("text-[11px] px-2.5 py-1 rounded-full font-medium", badgeClass)}>{badge}</span>
    </motion.div>
  );
}
