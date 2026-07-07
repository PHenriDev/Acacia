"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Sidebar from "./sidebar";
import { getAuth } from "@/lib/store";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  useEffect(() => { if (!getAuth()) router.replace("/login"); }, [router]);
  return (
    <div className="min-h-screen bg-creme">
      <Sidebar />
      <main className="md:ml-[240px] min-h-screen pt-14 md:pt-0 pb-20 md:pb-0">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="p-5 md:p-8 max-w-7xl mx-auto">
          {children}
        </motion.div>
      </main>
    </div>
  );
}
