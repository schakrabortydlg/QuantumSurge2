import Link from "next/link";
export function Logo() { return <Link href="/" className="inline-flex items-center gap-2 font-black tracking-tight text-white" aria-label="Quantum Surge home"><span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-400 text-lg text-slate-950" aria-hidden>↗</span><span>QUANTUM <span className="text-emerald-300">SURGE</span></span></Link>; }
